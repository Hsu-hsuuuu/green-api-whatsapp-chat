# Implementation plan

See [architecture decisions](design.md) and [browser checks](../../../docs/preflight.md).

## 0. Preflight (no implementation)

- [x] 0.1 Confirm D1–D5 and scope in design; obtain a separate authorized WhatsApp instance and consenting contact.
- [x] 0.2 Verify official host, CORS/browser flow, CheckWhatsapp, SendMessage, incoming reply, ACK and empty poll (docs/preflight.md). Sanitize evidence; revise draft if mismatch.
- [x] 0.3 Configure OpenSpec, record the CLI version and validate the WhatsApp change.
- [x] 0.4 Review the session, chat, notification and UI requirements.

## 1. Foundation

- [x] 1.1 Inspect repo, establish compatible Node/npm, initialize React TS Vite in existing repo without destructive overwrite; install project dependencies.
- [x] 1.2 Enable strict TypeScript, lint, format, Vitest with RTL and MSW; add npm scripts typecheck, lint, format:check, test:run, build. Use synthetic fixtures only.
- [x] 1.3 Set initial layout/styles and architecture folders only when needed. Add .gitignore for dependencies/build/secrets/temporary files.
- [x] 1.4 Run type checking, lint, formatting, tests and a production build.

## 2. Session / API

- [x] 2.1 Implement HTTPS trusted-origin URL construction, fetch client with cancellation, method-specific timeout, guarded parsing and redacted errors.
- [x] 2.2 Use React Query over Fetch for explicit connection with no credential caching or replay. Implement state/settings contracts; form validation, connect flow with authorized WhatsApp HTTP configuration, loading/failures; no automatic instance mutation.
- [x] 2.3 Isolate credentials and session lifetime; local disconnect aborts requests, resets state; document separate instance/one tab/memory limitation before connect.
- [ ] 2.4 Test malformed response, wrong creds, notAuthorized, blocked/suspended, CORS-like failure, configuration mismatch, malicious host, stale results/disconnect.

## 3. Create chat / send

- [x] 3.1 Implement phone normalization and validation; CheckWhatsapp with string chatId, existsWhatsapp, linked @lid and limit errors; duplicate chats select existing canonical chatId.
- [x] 3.2 Implement chat selection and plain-text composer with empty/length validation and captured session/chat; show pending/accepted/error/unknown and keep draft appropriately.
- [ ] 3.3 Test normalized request, unconfirmed recipient, malformed response, duplicate phone/chatId, limits, send success/error/uncertain result, no auto retry, rapid submits, switch/disconnect during request, multiline/emoji.
- [x] 3.4 Review message routing and draft isolation when switching chats.

## 4. Notification loop

- [ ] 4.1 Implement sequential ReceiveNotification/processing/DeleteNotification service; session/cancellation and single-loop guard; runtime validate text event variants; intentional ignores and dedup.
- [ ] 4.2 Implement backoff/stop/manual reconnect and ack failure handling, preserving same-session dedup state; safe error UI independent of send operations.
- [ ] 4.3 Test exact order, both empty forms, wrong instance, supported/ignored events, inactive chat, duplicates, malformed envelope/body, ack result false/error, backoff, permanent errors, disconnect during receive/ack/sleep, StrictMode rapid restart and old-session event prevention.
- [ ] 4.4 Review receive and acknowledgement ordering under cancellation.

## 5. UX / acceptance / release

- [ ] 5.1 Refine desktop/mobile (320px and common desktop viewport), keyboard navigation, labels/focus, empty/error states, long multiline messages, scrolling, composer behavior. No feature creep.
- [ ] 5.2 Complete integration tests via RTL/MSW and real authorized end-to-end smoke from browser including string lookup and reply matching. Collect sanitized notes; optionally screen recording with no tokens or personal data.
- [ ] 5.3 Run full typecheck/lint/format/test/build, review diff and secret hygiene; test clean clone install/build and exact instructions.
- [ ] 5.4 Write README (local setup, instance setup, manual scenario, commands, architecture decisions, limitations, verified outcome).
- [ ] 5.5 Verify acceptance criteria and validate OpenSpec before syncing and archiving the change.
- [ ] 5.6 For a hosted demo, verify CORS and the real conversation flow on the deployed origin.
- [ ] 5.7 Review the final documentation from a clean checkout before submission. Compare the README, API notes and OpenSpec with the assignment and shipped behavior. Run the documented commands, check links and case-sensitive paths after any archive, and verify that limitations and test results are accurate. Check the public tree and demo assets for private notes, credentials and personal data.
