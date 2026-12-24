# -*- coding: utf-8 -*-
"""
@file backend/app/services/comfyui.py
@description ComfyUI 无依赖客户端：工作流提交、参考图上传与产物轮询。
@author YYC³ Team <admin@0379.email>
@version 1.2.0
@created 2026-12-18
@updated 2026-12-25
@status active
@tags [yyc3-music-video, backend]

copyright YanYuCloudCube Team
license MIT

@brief ComfyUI 无依赖客户端：工作流提交、参考图上传与产物轮询。
"""

import http.client
import ipaddress
import json
import os
import socket
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from pathlib import Path


class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    """禁止跟随重定向，避免 SSRF 绕过目标校验。"""

    def redirect_request(self, req, fp, code, msg, headers, newurl):  # type: ignore[override]
        raise urllib.error.HTTPError(
            req.full_url, code, f"Redirect blocked: {newurl}", headers, fp
        )


class _PinnedHTTPConnection(http.client.HTTPConnection):
    """将连接固定到已校验的 IP，防止 DNS 重绑定。"""

    def __init__(self, host, port=None, *, resolved_ip, **kwargs):
        super().__init__(host, port, **kwargs)
        self._resolved_ip = resolved_ip

    def connect(self):
        self.sock = socket.create_connection(
            (self._resolved_ip, self.port), self.timeout, self.source_address
        )
        if self._tunnel_host:
            self._tunnel()


class _PinnedHTTPSConnection(http.client.HTTPSConnection):
    """固定目标 IP 连接，同时保留原始主机名用于证书校验与 SNI。"""

    def __init__(self, host, port=None, *, resolved_ip, **kwargs):
        super().__init__(host, port, **kwargs)
        self._resolved_ip = resolved_ip

    def connect(self):
        sock = socket.create_connection(
            (self._resolved_ip, self.port), self.timeout, self.source_address
        )
        self.sock = self._context.wrap_socket(sock, server_hostname=self.host)
        if self._tunnel_host:
            self._tunnel()


class _PinnedHTTPHandler(urllib.request.HTTPHandler):
    def __init__(self, resolved_ip: str) -> None:
        super().__init__()
        self._resolved_ip = resolved_ip

    def http_open(self, req):
        return self.do_open(
            lambda host, **kwargs: _PinnedHTTPConnection(
                host, resolved_ip=self._resolved_ip, **kwargs
            ),
            req,
        )


class _PinnedHTTPSHandler(urllib.request.HTTPSHandler):
    def __init__(self, resolved_ip: str) -> None:
        super().__init__()
        self._resolved_ip = resolved_ip

    def https_open(self, req):
        return self.do_open(
            lambda host, **kwargs: _PinnedHTTPSConnection(
                host, resolved_ip=self._resolved_ip, **kwargs
            ),
            req,
            context=self._context,
        )


def _allowed_hosts() -> set[str]:
    raw = os.getenv("COMFYUI_ALLOWED_HOSTS", "")
    return {item.strip().lower().rstrip(".") for item in raw.split(",") if item.strip()}


def _host_matches_allowlist(hostname: str, allowed: set[str]) -> bool:
    host = hostname.lower().rstrip(".")
    for pattern in allowed:
        if pattern == host:
            return True
        if pattern.startswith("*.") and host.endswith(pattern[1:]) and host != pattern[2:]:
            return True
    return False


def resolve_outbound_target(raw_url: str) -> tuple[urllib.parse.ParseResult, str]:
    """校验服务端出站 URL 并返回解析后的固定 IP。

    安全策略：
    - 仅允许 http/https，拒绝 URL 内嵌凭据与非法端口；
    - 可选 `COMFYUI_ALLOWED_HOSTS` 逗号分隔白名单（精确主机或 `*.example.com`）；
    - 解析全部地址并拒绝 link-local、组播、保留、未指定与云元数据地址；
    - 默认拒绝 loopback/private；自托管本地/内网 ComfyUI 必须显式设置
      `COMFYUI_ALLOW_LOCAL_NETWORK=1`（或 true/yes）后放行；
    - 返回固定 IP 供连接层复用，避免校验后 DNS 重绑定。
    """
    parsed = urllib.parse.urlparse(raw_url)
    if parsed.scheme not in {"http", "https"}:
        raise ValueError("ComfyUI URL must use http or https")
    if parsed.username or parsed.password:
        raise ValueError("ComfyUI URL must not contain credentials")
    hostname = parsed.hostname
    if not hostname:
        raise ValueError("ComfyUI URL must include a hostname")
    allowed_hosts = _allowed_hosts()
    if allowed_hosts and not _host_matches_allowlist(hostname, allowed_hosts):
        raise ValueError("ComfyUI host is not in COMFYUI_ALLOWED_HOSTS")
    try:
        port = parsed.port or (443 if parsed.scheme == "https" else 80)
    except ValueError as exc:
        raise ValueError("ComfyUI URL port is invalid") from exc
    try:
        infos = socket.getaddrinfo(hostname, port, type=socket.SOCK_STREAM)
    except OSError as exc:
        raise ValueError("ComfyUI hostname could not be resolved") from exc
    allow_local = os.getenv("COMFYUI_ALLOW_LOCAL_NETWORK", "0").lower() in {
        "1",
        "true",
        "yes",
    }
    pinned_ip = ""
    metadata_ips = {"169.254.169.254", "fd00:ec2::254"}
    shared_address_space = ipaddress.ip_network("100.64.0.0/10")
    for info in infos:
        address = info[4][0].split("%", 1)[0]
        ip = ipaddress.ip_address(address)
        if str(ip) in metadata_ips:
            raise ValueError("ComfyUI URL points to a cloud metadata address")
        if ip.is_link_local or ip.is_multicast or ip.is_reserved or ip.is_unspecified:
            raise ValueError("ComfyUI URL points to a disallowed address")
        is_shared = (
            ip.version == 4 and ip in shared_address_space
        )
        if (ip.is_loopback or ip.is_private or is_shared) and not allow_local:
            raise ValueError(
                "ComfyUI URL points to loopback/private network; "
                "set COMFYUI_ALLOW_LOCAL_NETWORK=1 only for a trusted self-hosted instance"
            )
        if not pinned_ip:
            pinned_ip = str(ip)
    if not pinned_ip:
        raise ValueError("ComfyUI hostname did not resolve to an address")
    return parsed, pinned_ip


def validate_outbound_url(raw_url: str) -> str:
    """校验服务端出站 URL 并返回规范化 URL。"""
    parsed, _ = resolve_outbound_target(raw_url)
    return parsed.geturl().rstrip("/")


class ComfyUIClient:
    """Small dependency-free client for a self-hosted ComfyUI instance."""

    def __init__(self, base_url: str | None = None) -> None:
        raw_url = base_url or os.getenv("COMFYUI_URL", "http://127.0.0.1:8188")
        self.base_url = validate_outbound_url(raw_url)
        self.client_id = str(uuid.uuid4())

    def _request(
        self,
        path: str,
        *,
        data: bytes | None = None,
        headers: dict[str, str] | None = None,
        timeout: int = 30,
    ):
        parsed, pinned_ip = resolve_outbound_target(f"{self.base_url}{path}")
        opener = urllib.request.build_opener(
            urllib.request.ProxyHandler({}),
            _NoRedirectHandler(),
            _PinnedHTTPHandler(pinned_ip),
            _PinnedHTTPSHandler(pinned_ip),
        )
        request = urllib.request.Request(
            parsed.geturl(), data=data, headers=headers or {}
        )
        return opener.open(request, timeout=timeout)

    def queue_workflow(self, workflow: dict) -> str:
        body = json.dumps({"prompt": workflow, "client_id": self.client_id}).encode()
        with self._request(
            "/prompt",
            data=body,
            headers={"Content-Type": "application/json"},
            timeout=30,
        ) as response:
            return json.load(response)["prompt_id"]

    def upload_image(self, image_path: Path) -> str:
        boundary = f"----yyc3-music-video-{uuid.uuid4().hex}"
        filename = image_path.name
        body = (
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="image"; filename="{filename}"\r\n'
            "Content-Type: application/octet-stream\r\n\r\n"
        ).encode() + image_path.read_bytes() + f"\r\n--{boundary}--\r\n".encode()
        with self._request(
            "/upload/image",
            data=body,
            headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
            timeout=120,
        ) as response:
            result = json.load(response)
        return result["name"]

    def wait_for_outputs(self, prompt_id: str, timeout: int = 3600) -> list[dict]:
        deadline = time.monotonic() + timeout
        encoded_prompt_id = urllib.parse.quote(prompt_id, safe="")
        while time.monotonic() < deadline:
            with self._request(f"/history/{encoded_prompt_id}", timeout=30) as response:
                history = json.load(response)
            if prompt_id in history:
                outputs = history[prompt_id].get("outputs", {})
                return [image for node in outputs.values() for image in node.get("images", [])]
            time.sleep(2)
        raise TimeoutError(f"ComfyUI job {prompt_id} timed out")

    def generate(self, workflow_path: Path, substitutions: dict[str, object]) -> list[dict]:
        workflow = json.loads(workflow_path.read_text())
        for node_id, values in substitutions.items():
            workflow[str(node_id)]["inputs"].update(values)
        return self.wait_for_outputs(self.queue_workflow(workflow))

    def generate_with_reference(
        self,
        workflow_path: Path,
        prompt: str,
        reference_path: Path | None,
        motion_strength: float,
        output_prefix: str,
    ) -> list[dict]:
        """Run an API-format workflow whose node IDs are configurable.

        Default IDs match the example workflow contract: CLIP text=6,
        LoadImage/IP-Adapter input=31, motion=42, SaveImage=55.
        """
        substitutions: dict[str, dict[str, object]] = {
            os.getenv("COMFY_PROMPT_NODE", "6"): {"text": prompt},
            os.getenv("COMFY_MOTION_NODE", "42"): {"motion_scale": motion_strength},
            os.getenv("COMFY_OUTPUT_NODE", "55"): {"filename_prefix": output_prefix},
        }
        if reference_path:
            substitutions[os.getenv("COMFY_REFERENCE_NODE", "31")] = {
                "image": self.upload_image(reference_path),
            }
        return self.generate(workflow_path, substitutions)


# --- End of backend/app/services/comfyui.py | YYC³（YanYuCloudCube™ · 注册商标）---
# YYC³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
