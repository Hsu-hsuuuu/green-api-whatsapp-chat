## ADDED Requirements

### Requirement: Connect an authorized WhatsApp instance
The application SHALL accept only idInstance and apiTokenInstance in the form and use a trusted GREEN-API origin from project configuration. It SHALL establish a local chat session only after credential validation and confirmation of an authorized WhatsApp instance configured for HTTP notifications.

#### Scenario: Valid connection
- **WHEN** the user submits syntactically valid credentials to a verified official HTTPS host and GetStateInstance returns authorized and GetSettings confirms empty webhookUrl and incomingWebhook yes
- **THEN** the application enters the connected chat workspace and can begin notification reception

#### Scenario: Invalid or unready connection
- **WHEN** input is missing/invalid, the host is untrusted, credentials are rejected, the instance is not authorized, or HTTP settings are incompatible
- **THEN** the application remains disconnected, gives actionable sanitized feedback and does not start notification reception

#### Scenario: Unavailable or malformed API response
- **WHEN** a connection request fails, times out or returns an unexpected response
- **THEN** loading ends, a safe error is shown, and the user can correct input or retry without creating duplicate sessions

### Requirement: Session privacy and isolation
The application SHALL use in-memory credentials only and SHALL explain in the README setup instructions that the test instance must be dedicated, without competing queue consumers, and that chat history is not persisted. The application SHALL not mutate the remote instance settings or expose credentials in app logs, storage, UI error details or navigation.

#### Scenario: Connect with a nonofficial host
- **WHEN** a user attempts to override the configured host via form data or page URL
- **THEN** the token is never sent to that host

#### Scenario: Disconnect or reload
- **WHEN** the user disconnects or reloads the application
- **THEN** local chat data, drafts and credentials are cleared and no remote logout is performed

#### Scenario: Stale operation
- **WHEN** a request from an ended session resolves after disconnect or reconnection
- **THEN** its result does not mutate the active session and the local cancellation path does not surface a spurious failure
