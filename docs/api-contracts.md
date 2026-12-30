# GREEN-API WhatsApp · Контракты MVP

Сверено 30.12.2026. [Результаты локальной проверки](preflight.md) отделены от требований к реализации.

## Соединение

Использовать [хост из кабинета](https://green-api.com/docs/api/recommendations/using-green-api-hosts/). Для проверенного инстанса разрешён точный origin `https://7107.api.greenapi.com`. Для других кластеров сверить адрес и явно дополнить список. Не вычислять хост по idInstance. Не отправлять токен на произвольный URL. Исключить userinfo, пути кроме корня, query, fragment и редиректы. Базовые поля формы — idInstance и apiTokenInstance.

Формат пути — `/waInstance{idInstance}/{method}/{apiTokenInstance}`. Проверять и кодировать сегменты, не журналировать URL. Клиент проверяет HTTP-статус и валидирует нужные поля из unknown. В ошибках не возвращать ответ API, токен или адрес запроса.

| Метод | Условие успеха |
|---|---|
| GET [getStateInstance](https://green-api.com/docs/api/account/GetStateInstance/) | stateInstance равен authorized. При notAuthorized, starting, blocked, suspended или неизвестном состоянии остановить подключение |
| GET [getSettings](https://green-api.com/docs/api/account/GetSettings/) | incomingWebhook равен yes и webhookUrl равен пустой строке. Не требовать typeInstance. Не хранить полный ответ |
| POST [checkWhatsapp](https://green-api.com/docs/api/service/CheckWhatsapp/) | existsWhatsapp строго true. Значение false, неполный ответ, ошибки транспорта и лимиты различать |
| POST [sendMessage](https://green-api.com/docs/api/sending/SendMessage/) | Непустой строковый idMessage означает принятие запроса |
| GET [receiveNotification](https://green-api.com/docs/api/receiving/technology-http-api/ReceiveNotification/) | Пустое тело, JSON null либо объект с целочисленным receiptId и объектом body |
| DELETE [deleteNotification](https://green-api.com/docs/api/receiving/technology-http-api/DeleteNotification/) | Добавить /{receiptId} после токена. Подтверждение только при result равном true |

## Чат и отправка

Номер вводится в международном формате. Разрешить начальный плюс, пробелы, дефисы и скобки. Отвергать буквы, добавочные номера и ведущий ноль. Хранить цифры строкой. Для проверки передать только `chatId` в формате `<digits>@c.us`. Числовой параметр phoneNumber устарел. Не запускать проверку при наборе и не повторять автоматически.

После положительной проверки сохранить адрес по номеру и связать его с корректным идентификатором @lid из того же ответа, если он присутствует. Не выводить телефон из [@lid](https://green-api.com/docs/faq/lid-important-differences/). Использовать общий ключ локального чата для совпавших адресов, дедупликации и черновика. Для отправки в проверенном режиме использовать адрес @c.us. При несовместимом режиме идентификаторов остановиться и уточнить контракт.

JSON для отправки содержит chatId и message. Лимит сервиса — 20 000 символов. Проверять границы и emoji, не обрезать текст. Отклонять пустые и пробельные сообщения, сохранять переводы строк. Захватывать сессию, чат и версию черновика перед отправкой. При неопределённом исходе не отправлять повторно автоматически. Принятие API не подтверждает доставку.

## Очередь

Один последовательный потребитель. Параметр receiveTimeout в секундах от 5 до 60, в проверке — 10. Локальный таймаут должен быть длиннее. Пустое тело и JSON null не требуют ACK. Невалидный JSON не считать пустой очередью. При немедленных пустых ответах делать паузу.

Проверять body.typeWebhook = incomingMessageReceived, instanceData.idInstance после нормализации, строковые senderData.chatId и idMessage, timestamp в секундах. Переводить время в миллисекунды один раз.

- [textMessage](https://green-api.com/docs/api/receiving/notifications-format/incoming-message/TextMessage/) — messageData.textMessageData.textMessage.
- [extendedTextMessage](https://green-api.com/docs/api/receiving/notifications-format/incoming-message/ExtendedTextMessage/) — messageData.extendedTextMessageData.text.

Сначала применить сообщение один раз по ключу сессия + локальный чат + idMessage либо явно классифицировать событие как пропущенное. Затем подтвердить только соответствующий receiptId. Неизвестные чаты, группы, неподдерживаемые события и повреждённое содержимое с корректной оболочкой могут быть пропущены с ACK только на выделенном инстансе после предупреждения пользователя. При отсутствии корректной оболочки, receiptId или объекта body не выполнять ACK. При чужом идентификаторе инстанса остановить обработку.

Если удаление не подтверждено, не переходить к следующему чтению. result=false неоднозначен. При временной ошибке ограниченно повторять только тот же ACK, при неопределённости приостановить цикл. Сохранять дедупликацию при возобновлении сессии. Ограничить повторы при сетевых ошибках и 5xx, учитывать Retry-After при ограничениях. При ошибках доступа остановиться. Отмена при выходе не должна показывать ошибку или допускать позднюю запись в новую сессию.
