# WhatsApp text chat MVP

## Why

Complete GREEN-API React take-home assignment (v5) for its explicitly permitted WhatsApp alternative. Focus on reliable exchange of text, not on implementing a full messenger.

## What Changes

- Connect a local session with authorized WhatsApp GREEN-API credentials.
- Resolve a private peer by international phone, create/select a unique chat.
- Send only text; receive and acknowledge notifications through HTTP API.
- Present a responsive original messenger-style layout and clear states.
- Include test suite and reviewer-friendly local setup instructions.

No full account sync or history retrieval; no media, groups, calls, delivery/read tracking, external messages sent from other clients, multiple accounts, authentication proxy, persistence or analytics in baseline. A dedicated test instance is required.

## Capabilities

### New Capabilities

- `session`: validate and isolate credentials, configuration and connect/disconnect.
- `chat`: resolve contacts, maintain local chat list, send text.
- `notifications`: serial receive/ack lifecycle and deduplication.
- `chat-ui`: minimal responsive, accessible user interface and errors.

### Modified Capabilities

None (new project).

## Impact

New frontend SPA, official GREEN-API WhatsApp HTTP endpoints; direct browser integration. Risk areas: real browser CORS, phone privacy, secret handling, destructive ack, transient network errors, in-memory history and concurrent consumers. See design.md for decisions and docs/preflight.md for the browser check.
