## ADDED Requirements

### Requirement: Minimal responsive chat workspace
The application SHALL provide an original messenger-style UI for the permitted flow, with clear connect, create-chat, chat list, conversation, composer and disconnect actions. No unrelated messenger features are required. The application SHALL show timestamps, incoming/outgoing distinctions, empty states and actionable feedback.

#### Scenario: Desktop and narrow viewport
- **WHEN** an authorized user opens the app on desktop or a narrow mobile viewport (including 320px)
- **THEN** chat list and active conversation are usable without horizontal page overflow and a mobile user can return to the list

#### Scenario: Empty workspace or conversation
- **WHEN** no chats exist or no active chat has messages
- **THEN** the application explains the next action rather than displaying placeholder fake messages

#### Scenario: Incoming reply
- **WHEN** the selected chat receives a supported text notification
- **THEN** the message appears automatically in readable order without a page refresh, using normal text rendering and preserving multiline content

#### Scenario: User reads previous messages
- **WHEN** new text arrives while the user is scrolled away from the latest messages
- **THEN** the UI does not forcibly jump to the bottom; the user can navigate to latest messages

### Requirement: Accessible operation and reliable feedback
The application SHALL use accessible form labels, keyboard-operable controls, visible focus, readable contrast and meaningful text for loading/errors/status. It SHALL render message contents as text without executing HTML.

#### Scenario: Keyboard interaction
- **WHEN** the user navigates with a keyboard
- **THEN** form fields, chat selection and send/disconnect controls can be reached and activated, pending controls have meaningful disabled state, and focus is not trapped

#### Scenario: Connection degraded
- **WHEN** the notification loop is retrying or paused
- **THEN** the workspace exposes the receiving condition and a recovery action when applicable, without implying messages are being received normally

#### Scenario: Hostile text or long content
- **WHEN** a message contains HTML-looking text, long words, line breaks or emoji
- **THEN** the content displays literally and wraps within the conversation without script execution or layout overflow
