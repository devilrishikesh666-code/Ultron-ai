# API

## GET /api/health

Returns assistant status, provider, model and whether a server key is configured.

## POST /api/chat

Body: `{ "messages": [{ "role": "user", "content": "Hello" }] }`

Send `x-owner-token` only for verified Owner Mode.

## GET /api/admin/status

Requires `x-owner-token`. Returns provider status for the owner.
