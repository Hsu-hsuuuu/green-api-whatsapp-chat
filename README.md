# WhatsApp Chat · GREEN-API

Приложение на React и TypeScript для обмена текстовыми сообщениями в личных чатах WhatsApp через GREEN-API.

[Открыть демо](https://hsu-hsuuuu.github.io/green-api-whatsapp-chat/) · [Локальный запуск](#локальный-запуск) · [Как проверить переписку](#как-проверить-переписку)

## Локальный запуск

Проверено с Node.js 22.22.2 и npm 10.9.7. Версия Node.js указана в `.nvmrc`.

```sh
git clone https://github.com/Hsu-hsuuuu/green-api-whatsapp-chat.git
cd green-api-whatsapp-chat
npm ci
npm run dev
```

Откройте адрес из терминала. Для запуска приложения и тестов ключи не нужны.

## Как проверить переписку

Используйте **отдельный тестовый инстанс** в одной вкладке без других обработчиков очереди. Приложение удаляет из очереди обработанные уведомления, включая события неизвестных чатов. Токен передаётся напрямую в GREEN-API и виден в сетевой панели браузера.

1. Авторизуйте WhatsApp в кабинете GREEN-API. Включите входящие уведомления и оставьте URL вебхука пустым.
2. Сверьте `apiUrl` инстанса. Демо использует `https://7107.api.greenapi.com`. Для другого хоста измените [src/config/api.ts](src/config/api.ts) и запустите проект локально.
3. Введите `idInstance` и `apiTokenInstance`. Нажмите «+» и создайте чат с номером второго аккаунта в международном формате.
4. Отправьте сообщение и ответьте со второго аккаунта. Ответ появится в чате без обновления страницы.

Для двойной галочки включите [уведомления о статусах отправленных сообщений](https://green-api.com/docs/api/receiving/notifications-format/outgoing-message/OutgoingMessageStatus/). После выхода или перезагрузки страницы история и черновики очищаются.

## Разработка

Zustand хранит состояние чатов в памяти вкладки. TanStack Query управляет запросами подключения и отправки. Отдельный цикл последовательно получает и подтверждает уведомления.

```sh
npm run test:run
npm run lint
npm run build
npm run preview
```

[Спецификации OpenSpec](openspec/changes/whatsapp-text-chat/specs/) · [Архитектура](openspec/changes/whatsapp-text-chat/design.md) · [Контракты API](docs/api-contracts.md) · [Проверка в браузере](docs/preflight.md) · [CI/CD](.github/workflows/pages.yml)
