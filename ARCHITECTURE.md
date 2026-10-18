# FLO Studio architecture

The current preview uses the repository's React/Vite runtime. A production deployment can replace `frontend/` below with Next.js 14+ without changing the API contract.

```text
flo-studio/
├── frontend/                       # Next.js App Router production client
│   ├── app/
│   │   ├── api/
│   │   │   ├── assets/audio/
│   │   │   ├── assets/reference/
│   │   │   └── generations/        # Authenticated BFF proxies
│   │   ├── projects/[id]/page.tsx
│   │   ├── studio/page.tsx
│   │   └── layout.tsx
│   ├── components/
│   │   ├── audio/
│   │   │   ├── audio-source-picker.tsx
│   │   │   └── waveform-editor.tsx # WaveSurfer + beat regions
│   │   ├── generation/
│   │   │   ├── character-reference.tsx
│   │   │   ├── scene-timeline.tsx
│   │   │   └── visual-controls.tsx
│   │   ├── export/export-modal.tsx
│   │   └── ui/                     # Shared accessible primitives
│   ├── stores/generation-store.ts  # Zustand
│   └── lib/
│       ├── api.ts
│       └── upload.ts
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI routes and polling endpoint
│   │   ├── celery_app.py           # Redis/Celery configuration
│   │   ├── api/
│   │   │   ├── assets.py
│   │   │   ├── generations.py
│   │   │   └── projects.py
│   │   ├── db/
│   │   │   ├── models.py           # Project, Asset, Job, Scene, Export
│   │   │   └── session.py          # Async SQLAlchemy/PostgreSQL
│   │   ├── services/
│   │   │   ├── comfyui.py          # Workflow + reference upload client
│   │   │   ├── media.py            # Upload, librosa, Demucs boundaries
│   │   │   └── storage.py          # Filesystem/MinIO adapter
│   │   └── workers/
│   │       └── pipeline.py          # Audio → beats → video → FFmpeg
│   └── requirements.txt
├── workflows/
│   ├── animatediff-ipadapter.json
│   ├── instantid-svd.json
│   └── controlnet-pose.json
├── scripts/
│   └── generate_audio.py            # MusicGen/Stable Audio adapter
├── data/
│   ├── assets/
│   │   ├── audio/{asset_id}/
│   │   └── references/{asset_id}/
│   └── jobs/{job_id}/                # Analysis, frames, stems, exports
├── infra/
│   ├── docker-compose.yml            # API, GPU worker, Postgres, Redis, MinIO
│   └── nginx.conf
└── .env.example
```

## API contract

1. `POST /assets/audio` accepts MP3, WAV, or FLAC up to 100MB. It streams the body to disk rather than buffering it in memory, then returns BPM, duration, beat/transient timestamps, and a reduced energy envelope.
2. `POST /assets/character-reference` accepts JPEG, PNG, or WebP and stores metadata alongside the source.
3. `POST /generations` accepts either an audio asset ID or a generation prompt, an optional reference ID, timed scene prompts, motion settings, and export options.
4. `GET /generations/{job_id}` exposes Celery state, stage, percentage, and the completed artifact metadata.

## Worker flow

`generate_music_video` runs one GPU job at a time:

1. **Audio prep:** transcodes an upload or invokes MusicGen/Stable Audio, analyzes BPM/onsets/RMS with librosa, and optionally separates vocals/instrumental stems with Demucs.
2. **Character control:** uploads the reference to ComfyUI and patches the API-format workflow's IP-Adapter, InstantID, or ControlNet image node.
3. **Scene rendering:** combines timed scene descriptions with the style and motion strength, then runs AnimateDiff or SVD.
4. **Interpolation:** optionally sends the result through a configured RIFE binary for 60fps output.
5. **Beat sync:** FFmpeg adds short color pulses on selected beats, crops/scales to 16:9, 9:16, or 1:1, and muxes 320kbps AAC audio into a fast-start MP4.

The ComfyUI node IDs are environment-configurable (`COMFY_PROMPT_NODE`, `COMFY_REFERENCE_NODE`, `COMFY_MOTION_NODE`, `COMFY_OUTPUT_NODE`) so exported workflows do not require Python changes.

## Storage and scaling

Local filesystem storage is the default and requires no cloud account. The production `storage.py` boundary should expose `put`, `open`, `exists`, and signed-download methods; select filesystem or self-hosted MinIO through `STORAGE_BACKEND`. PostgreSQL stores logical project/history records only, while large binaries remain in object storage. Redis is disposable queue/result infrastructure.

Run the API and worker from `backend/` after PostgreSQL/Redis, ComfyUI, FFmpeg, and the model adapter are available:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
celery -A app.celery_app.celery_app worker --loglevel=info --concurrency=1
```

The worker concurrency should normally remain at one task per GPU. Restrict the API to a trusted network or add authentication before exposing it; local artifact paths must be served through authorized download routes rather than returned directly in a public deployment.
