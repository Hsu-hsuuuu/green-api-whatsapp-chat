## ADDED Requirements

### Requirement: Create and select a private chat by phone
The application SHALL accept an international phone number, validate it and resolve it using CheckWhatsapp with a string chatId. It SHALL associate the verified phone address with any valid direct @lid returned for the same lookup. The application SHALL support a list of locally created chats without duplicate identifiers.

#### Scenario: Valid recipient
- **WHEN** the user submits a valid phone and CheckWhatsapp returns existsWhatsapp true for a direct phone address
- **THEN** one chat is created or reused and selected

#### Scenario: Different WhatsApp identifiers for one peer
- **WHEN** a verified phone address and its linked @lid identify the same contact
- **THEN** a reply under either identifier belongs to the same conversation and an unrelated @lid is never matched by its digits

#### Scenario: Duplicate chat
- **WHEN** an existing normalized phone or different input resolving to the same chatId is submitted
- **THEN** the existing chat is selected without a duplicate or loss of prior messages

#### Scenario: Invalid recipient
- **WHEN** phone input is syntactically invalid
- **THEN** no lookup request is sent and the field displays validation feedback

#### Scenario: Not discoverable or rate-limited
- **WHEN** CheckWhatsapp returns existsWhatsapp false, an application failure shape or an HTTP/network error
- **THEN** no new chat appears, the input remains, and feedback distinguishes unconfirmed recipients, rate limits, instance and transport failures without automatic retries

### Requirement: Send text in selected chat
The application SHALL let the user send non-whitespace-only text not exceeding the documented 20000-character limit via SendMessage, retaining message direction and captured chat identity. A successful response SHALL indicate only API acceptance, not delivery or read status.

#### Scenario: Accepted text
- **WHEN** a valid message is submitted and the API returns a nonempty idMessage
- **THEN** the message appears once in its original chat as accepted and the submitted draft is cleared if it has not been edited or replaced

#### Scenario: Invalid or duplicate submission
- **WHEN** text is empty/whitespace-only, exceeds the length limit, or the same chat already has a send in flight
- **THEN** no additional send request is issued and actionable feedback or pending state is visible

#### Scenario: Rejected or uncertain send
- **WHEN** the API rejects a request or a transport failure prevents confirmation
- **THEN** pending ends with clear rejected or unknown outcome, the text remains available for intentional retry unless replaced by a newer draft, and there is no automatic resend

#### Scenario: Switch chat during sending
- **WHEN** the user selects another chat before the old send completes
- **THEN** the result belongs to the originally captured chat, selection stays unchanged, and the new chat's draft is not overwritten
