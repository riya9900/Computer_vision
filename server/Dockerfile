FROM python:3.12-slim

# uv = fast installer that respects uv.lock
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

WORKDIR /app
ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    PYTHONUNBUFFERED=1

# Install dependencies first (cached unless pyproject/uv.lock change)
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

# App code + the exported model results (data/demo)
COPY app ./app
COPY data/demo ./data/demo

ENV PATH="/app/.venv/bin:$PATH"
EXPOSE 8000

# Render/Railway/Fly give a PORT env var; default to 8000 locally
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
