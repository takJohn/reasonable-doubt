#!/bin/zsh
set -eu
export LLM_BASE_URL=${LLM_BASE_URL:-http://127.0.0.1:1234/v1}
export LLM_MODEL=${LLM_MODEL:-qwen4-35b-a3b}
export PORT=${PORT:-4175}
export LLM_CONTEXT_LENGTH=${LLM_CONTEXT_LENGTH:-16384}
export LLM_REASONING_EFFORT=${LLM_REASONING_EFFORT:-low}
LMS_BIN="${HOME}/.lmstudio/bin/lms"
if [[ -x "$LMS_BIN" ]] && [[ "$LLM_BASE_URL" == http://127.0.0.1:1234* || "$LLM_BASE_URL" == http://localhost:1234* ]]; then
  if ! curl -fsS --max-time 2 "${LLM_BASE_URL}/models" >/dev/null 2>&1; then
    "$LMS_BIN" server start
  fi
  if ! "$LMS_BIN" ps 2>/dev/null | grep -Fq "$LLM_MODEL"; then
    "$LMS_BIN" load "$LLM_MODEL" -y --context-length "$LLM_CONTEXT_LENGTH"
  fi
fi
exec node server.mjs
