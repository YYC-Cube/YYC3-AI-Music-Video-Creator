# -*- coding: utf-8 -*-
"""
@file backend/app/services/comfyui.py
@description ComfyUI 无依赖客户端：工作流提交、参考图上传与产物轮询。
@author YYC³ Team <admin@0379.email>
@version 1.0.0
@created 2026-12-18
@updated 2026-12-18
@status active
@tags [yyc3-music-video, backend]

copyright YanYuCloudCube Team
license MIT

@brief ComfyUI 无依赖客户端：工作流提交、参考图上传与产物轮询。
"""

import json
import os
import time
import urllib.request
import uuid
from pathlib import Path


class ComfyUIClient:
    """Small dependency-free client for a self-hosted ComfyUI instance."""

    def __init__(self, base_url: str | None = None) -> None:
        self.base_url = (base_url or os.getenv("COMFYUI_URL", "http://127.0.0.1:8188")).rstrip("/")
        self.client_id = str(uuid.uuid4())

    def queue_workflow(self, workflow: dict) -> str:
        body = json.dumps({"prompt": workflow, "client_id": self.client_id}).encode()
        request = urllib.request.Request(
            f"{self.base_url}/prompt",
            data=body,
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.load(response)["prompt_id"]

    def upload_image(self, image_path: Path) -> str:
        boundary = f"----yyc3-music-video-{uuid.uuid4().hex}"
        filename = image_path.name
        body = (
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="image"; filename="{filename}"\r\n'
            "Content-Type: application/octet-stream\r\n\r\n"
        ).encode() + image_path.read_bytes() + f"\r\n--{boundary}--\r\n".encode()
        request = urllib.request.Request(
            f"{self.base_url}/upload/image",
            data=body,
            headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
        )
        with urllib.request.urlopen(request, timeout=120) as response:
            result = json.load(response)
        return result["name"]

    def wait_for_outputs(self, prompt_id: str, timeout: int = 3600) -> list[dict]:
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            with urllib.request.urlopen(f"{self.base_url}/history/{prompt_id}", timeout=30) as response:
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
# 言语云³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
