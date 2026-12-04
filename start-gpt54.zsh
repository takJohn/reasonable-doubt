#!/bin/zsh
set -eu
if [[ -z ${OPENAI_API_KEY:-} ]]; then
  read -rs 'OPENAI_API_KEY?OpenAI API key (hidden): '
  print
fi
[[ -n $OPENAI_API_KEY ]] || { print -u2 'An OpenAI API key is required.'; exit 1; }
export LLM_API_KEY="$OPENAI_API_KEY"
export LLM_BASE_URL=https://api.openai.com/v1
export LLM_MODEL=gpt-5.4
export PORT=${PORT:-4174}
exec node server.mjs
