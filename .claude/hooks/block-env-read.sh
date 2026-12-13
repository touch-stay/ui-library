#!/usr/bin/env bash
# PreToolUse/Bash guard: deny any command that references a real env-secret file.
# Template files (.env.example/.sample/.template/.dist) stay readable.
#
# Ceiling: this is a string match on the command text. It blocks normal reads
# (cat/source/grep/$(<file)/redirection) but NOT deliberate obfuscation (.en''v).
# Airtight upgrade path: enable the sandbox and set
#   sandbox.filesystem.denyRead: ["**/.env*"]  (kernel-level open() block).

cmd=$(jq -r '.tool_input.command // empty' 2>/dev/null)
[ -z "$cmd" ] && exit 0

# Remove allowed template variants so only real secret files can still match.
stripped=${cmd//.env.example/}
stripped=${stripped//.env.sample/}
stripped=${stripped//.env.template/}
stripped=${stripped//.env.dist/}

# A real env file is `.env` followed by end-of-token (EOL or any non-letter,
# e.g. `.env`, `.env.local`, `.env `, `.env"`, `.env*`). `.environment` is safe.
if printf '%s' "$stripped" | grep -qE '\.env($|[^A-Za-z])'; then
  printf '%s' '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"Blocked: this command references a protected env file (.env / .env.local). Env secrets are off-limits to the agent; only .env.example/.sample/.template/.dist are readable."}}'
fi

exit 0
