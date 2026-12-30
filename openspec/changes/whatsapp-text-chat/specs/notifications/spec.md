## ADDED Requirements

### Requirement: Consume WhatsApp HTTP notifications sequentially
The application SHALL use a single cancellable ReceiveNotification / DeleteNotification loop for the connected session. It SHALL acknowledge only a valid receipt after applying the event or explicitly classifying it as ignored, and SHALL NOT clear the whole queue.

#### Scenario: Empty queue
- **WHEN** the poll returns HTTP success with a zero-length body or the JSON literal null
- **THEN** no message or acknowledgement is created and the next poll proceeds without busy looping

#### Scenario: Unexpected instance
- **WHEN** an incoming message belongs to another instance
- **THEN** stop with a safe error without applying or deleting that event

#### Scenario: Incoming text in a known private chat
- **WHEN** a valid incomingMessageReceived textMessage or extendedTextMessage matches the active session and a known private chat
- **THEN** the text, original chat ID and converted server timestamp are applied once before acknowledging the receipt; selection remains unchanged, including for a nonselected chat

#### Scenario: Duplicate message
- **WHEN** the same resolved chat and idMessage are received more than once in the same session
- **THEN** only one message is displayed and each valid processed receipt is acknowledged as appropriate

#### Scenario: Event outside scope
- **WHEN** a valid envelope represents an unsupported event, message type, group or untracked personal chat under the dedicated-instance consent
- **THEN** the event is explicitly ignored without adding a chat/message, then the receipt is acknowledged

#### Scenario: Invalid payload
- **WHEN** a valid envelope with an object body contains malformed or unsupported message content
- **THEN** the event is classified as discarded with safe feedback as appropriate and acknowledgement proceeds
- **WHEN** the envelope, object body or receipt itself is missing or invalid
- **THEN** no acknowledgement is fabricated; protocol failure leads to bounded recovery and visible stopped state when necessary

### Requirement: Recover from queue and network failures safely
The application SHALL distinguish acknowledgement success from false/ambiguous results. It SHALL not advance the queue loop after an unresolved acknowledgement, SHALL stop or back off for failures, and SHALL allow intentional recovery.

#### Scenario: Ack failure
- **WHEN** acknowledgement is transiently rejected or times out
- **THEN** the pending receipt is retried conservatively, without reapplying a message or receiving a new event until resolved

#### Scenario: Ambiguous ack or exhausted attempts
- **WHEN** deletion returns an ambiguous false/not-found or cannot be confirmed after bounded retries
- **THEN** the loop pauses with clear feedback; an explicitly verified already-deleted result may advance, otherwise manual recovery is required

#### Scenario: Poll failure
- **WHEN** receiving fails due to transient connection/5xx or rate limiting
- **THEN** the loop shows degraded status, delays/retries according to a bounded abortable policy, or prompts retry after applicable limit; no overlapping requests occur

#### Scenario: Permanent failure
- **WHEN** receiving or ack fails with invalid credentials or incompatible settings
- **THEN** the loop stops and prompts the user to correct the connection

### Requirement: Isolate notification lifecycle
The application SHALL stop the old local polling lifecycle on disconnect, teardown and session change, including active receive/ack/backoff. It SHALL reject late results and not start a replacement local loop before the prior one settles.

#### Scenario: StrictMode or rapid reconnect
- **WHEN** React effects remount or the user reconnects quickly
- **THEN** at most one local notification consumer is active and old completions do not write into a replacement session

#### Scenario: Reconnect within same session
- **WHEN** the user retries a stopped connection without logging out
- **THEN** the local chat state and deduplication are retained, and the previous loop is stopped before resuming
