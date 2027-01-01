# Design — WhatsApp text chat

## Context

The SPA supports private WhatsApp conversations through GREEN-API. See [API contracts](../../../docs/api-contracts.md) and [browser checks](../../../docs/preflight.md).

## Goals / Non-Goals

Goals: minimal text-only flow, maintainable code, safe async lifecycle, clear error states, reviewer can run project.
Non-goals: full messenger parity, exact copy of the reference UI, real-time sockets/webhooks, multi-account sync, delivery/read receipts, durable history, backend/SSO, extra libraries.

## Architecture decisions

D1: Zustand owns the session, chat list and messages. Formik manages local form state and Yup validates fields. Keep per-chat drafts local. TanStack React Query manages explicit connection, lookup and send operations through hooks. Disable automatic retries, focus refetch and delayed offline replay for these operations. Keep credentials out of query keys, mutation variables, cached results and errors. Clear session data and cancel pending work on disconnect. The receive/ack service owns its own cancellation and retry policy.
D2: Vite React TS SPA, native Fetch, styled-components with ThemeProvider, typed design tokens and createGlobalStyle. Ensure runtime validation with narrow type guards for required response fields. Direct official HTTPS origin from verified cabinet; fixed in src/config/api.ts; no unverified cluster derivation. No BFF unless CORS proves need.
D3: session memory only, known direct chats only. Other events are intentionally discarded and acknowledged under dedicated-instance consent. One tab/client consumes queue; no distributed locking implementation. A second consumer can steal notifications; state lost on reload/logout. This is a material limitation to state in the README setup instructions.
D4: original styling with the MAX web chat layout as reference: connect form then split chat list / active thread; mobile shows one at a time, accessible controls. Status of accepted API request only. No fake delivery/read checkmarks.
D5: npm + lockfile; Vitest/RTL/MSW; ESLint/Prettier, TS strict; no router, UI kit or extra production libs. Verify official installed Vite/Node compatibility, pin runtime support in README and lockfile, not speculative versions.

## Module boundaries

```
src/
  api/          HTTP client, WhatsApp endpoints, DTO validation, sanitized errors
  components/   ConnectionForm, ChatList, NewChatForm, ChatView, Composer (group by responsibility)
  hooks/        session connection, chat mutations, polling lifecycle
  services/     notification loop; framework-independent
  store/        session-scoped shared data/actions in Zustand
  types/        shared domain models only
  utils/        pure validation / normalization helpers
  config/       constants and trusted origins, if needed
  styles/       reset, tokens, global layout
  App.tsx
  main.tsx
```

Dependency direction: UI -> hooks/workflows -> API or store, service -> API plus injected event callbacks. API imports neither UI nor store; store has no network operations. Avoid mandatory empty folders, circular deps and barrel files that hide cycles. Prefer straightforward state updates over generic entities/repositories.

## Domain and UI states

- Credentials: idInstance, apiTokenInstance; strings, confined to session and not devtools/persist middleware. Opaque session generation/token separate from secret.
- Session: disconnected/connecting/connected; errors separate from notification health (polling/reconnecting/stopped).
- Chat: chatId string, normalized phone, optional name; selected chatId in shared state.
- Message: local or server ID, chatId, text, direction incoming/outgoing, timestamp in ms, status pending/accepted/failed/unknown as applicable. Dedup identity (session, chatId, idMessage) for server-accepted/inbound items.
- Chat lists stable by latest message time or creation time (tie-break stable). Incoming message in inactive chat updates the correct chat; selection unchanged. No unread counter required.
- Capture chatId/session when sending or checking; ignore stale results and prevent repeated submit. Draft stays with relevant composer; switching chats during send cannot misroute response. New/changed draft never overwritten by late result.

## Notification lifecycle

When session authorized and correctly configured, start exactly one sequential loop for that session. App/session hook owns start/stop; service receives explicit abort signal and tested injected interfaces. On cleanup abort active receive/backoff/ack; old promise must settle locally before another loop runs. Reject late completions using session generation, not merely isMounted flag. StrictMode's setup-cleanup-setup must not overlap active consumers. No claim that browser abort reverses server-side effects.

Receive -> parse envelope -> classify event -> apply once (or explicitly ignore) -> ack same receipt -> receive. Empty -> next poll. Poll timeout 10 seconds as tested, local timeout e.g. 30 seconds; protect unexpectedly immediate empty responses with small delay. On recoverable errors back off exponentially from ~1 s, cap ~30 s, after ~5 consecutive failures pause with reconnect action; make delay cancellable; honor valid Retry-After or stop and explain long limit. Backoff values are design defaults. Never retry sendMessage automatically.

When ack fails retain pending receipt in loop. On transient failure retry that ack only. Confirm successful deletion or explicit already-deleted result; uncertain/ambiguous outcomes stop after bounded retries, no busy loop. Manual reconnect restarts after old loop teardown; retain session state for dedup. Stopping due to auth or configuration requires explicit correction, not infinite retries. See contract notes for malformed messages and destructive ack.

## Risks / Trade-offs

- Direct frontend tokens visible to browser/user; no third parties, no logs, memory only. HTTPS/host validation/redirect refusal; production-grade secret protection would need a server-side credential boundary.
- Notification queue is destructive, not history sync; acknowledged messages lost on reload. Other clients/instances may race. Dedicated test instance and one consumer explicitly required.
- Use the verified phone address for sending and link a returned @lid only through the same lookup. No automatic retries, display actionable failure; no fallbacks silently.
- Send transport error may be ambiguous. User sees unknown outcome; intentional retry may duplicate. Do not label accepted as delivered.
- Local CORS passed. Check the deployed origin, string lookup and @lid path before claiming end-to-end coverage.
- UI and tests intentionally cover only MVP; no snapshots or arbitrary coverage quota.

## Review and release

Mock tests cover behavior in specs; manually run real consenting recipient flow after implementation. README must report limitations and actual checks.

## Remaining checks

Confirm string chatId lookup and reply matching in the integrated app. Repeat browser checks on the target origin before release.
