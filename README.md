# WhatsApp Chat · GREEN-API

React-приложение для обмена текстовыми сообщениями в личных чатах WhatsApp через GREEN-API.

**Статус.** Реализованы подключение, локальный выход, создание чатов, отправка и приём текстовых сообщений.

## Локальный запуск

Проверено с Node.js 22.22.2 и npm 10.9.7. Если установлен nvm, выполните `nvm use` в корне проекта.

```sh
npm ci
npm run dev
```

Откройте адрес из вывода Vite. Для стартовой страницы и автоматических тестов ключи GREEN-API не требуются.

## Подключение

Форма принимает ID инстанса и токен API. Проверенный адрес — `https://7107.api.greenapi.com`. Если в кабинете указан другой [хост GREEN-API](https://green-api.com/docs/api/recommendations/using-green-api-hosts/), перед запуском укажите его точный HTTPS-адрес в `src/config/api.ts` и перезапустите Vite. Не добавляйте в конфигурацию токен или ID.

Используйте выделенный тестовый инстанс в одной вкладке без других потребителей очереди. Включите входящие уведомления и оставьте URL вебхука пустым. Создайте чат до того, как собеседник ответит. После подключения приложение удаляет из очереди обработанные уведомления, включая пропущенные события неизвестных чатов и неподдерживаемые форматы. История не сохраняется. Выход завершает локальную сессию.

В форме нового чата можно заменить код +7 на другой международный код. Enter отправляет сообщение, Shift+Enter добавляет строку.

Одна галочка означает приём запроса сервисом. Две появляются после подтверждения прочтения. Для этого в кабинете включите [уведомления о сообщениях с телефона, сообщениях через API и статусах отправленных сообщений](https://green-api.com/docs/api/receiving/notifications-format/outgoing-message/OutgoingMessageStatus/).

## Спецификации

В проекте используется Spec-Driven Development (SDD). В OpenSpec описаны [границы проекта](openspec/changes/whatsapp-text-chat/proposal.md), [архитектурные решения](openspec/changes/whatsapp-text-chat/design.md) и [план реализации](openspec/changes/whatsapp-text-chat/tasks.md).

| Область                                                                        | Поведение                                        |
| ------------------------------------------------------------------------------ | ------------------------------------------------ |
| [Сессия](openspec/changes/whatsapp-text-chat/specs/session/spec.md)            | Подключение инстанса и завершение сессии         |
| [Чаты](openspec/changes/whatsapp-text-chat/specs/chat/spec.md)                 | Поиск по номеру и отправка текста                |
| [Уведомления](openspec/changes/whatsapp-text-chat/specs/notifications/spec.md) | Получение ответов и подтверждение обработки      |
| [Интерфейс](openspec/changes/whatsapp-text-chat/specs/chat-ui/spec.md)         | Адаптивная вёрстка, доступность и обратная связь |

Дополнительно — [контракты API](docs/api-contracts.md), [результаты проверки в браузере](docs/preflight.md) и [соглашения по компонентам](docs/component-style.md).

## Проверки

```sh
npm run spec:validate
npm run typecheck
npm run lint
npm run format:check
npm run test:run
npm run build
```
