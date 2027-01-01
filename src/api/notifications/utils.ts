import { invalidResponse, QueueStopError } from '../client';

const isObject = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export const parseReceipt = (value: unknown) => {
  if (value === null) return null;

  if (
    !isObject(value) ||
    typeof value.receiptId !== 'number' ||
    !Number.isSafeInteger(value.receiptId) ||
    value.receiptId <= 0 ||
    !isObject(value.body)
  )
    throw new Error(invalidResponse);

  return { receiptId: value.receiptId, body: value.body };
};

export const parseIncoming = (body: Record<string, unknown>, instance: string) => {
  const { instanceData, senderData, messageData, idMessage, timestamp, typeWebhook } = body;
  const id = isObject(instanceData) ? instanceData.idInstance : undefined;

  if ((typeof id === 'string' || typeof id === 'number') && String(id) !== instance)
    throw new QueueStopError('Уведомление другого инстанса. Проверьте подключение.');

  if (typeof id !== 'string' && typeof id !== 'number') return null;

  if (typeof idMessage !== 'string' || !idMessage.trim()) return null;

  if (
    typeWebhook === 'outgoingMessageStatus' &&
    (body.status === 'read' || body.status === 'failed' || body.status === 'noAccount') &&
    typeof body.chatId === 'string'
  ) {
    return { kind: 'status', status: body.status, sourceChatId: body.chatId, idMessage } as const;
  }

  if (typeWebhook !== 'incomingMessageReceived') return null;

  if (
    !isObject(senderData) ||
    typeof senderData.chatId !== 'string' ||
    !isObject(messageData) ||
    typeof timestamp !== 'number' ||
    !Number.isSafeInteger(timestamp) ||
    timestamp <= 0 ||
    timestamp > 8640000000000
  )
    return null;

  const { typeMessage, textMessageData, extendedTextMessageData } = messageData;
  let text: unknown;

  if (typeMessage === 'textMessage' && isObject(textMessageData))
    text = textMessageData.textMessage;

  if (typeMessage === 'extendedTextMessage' && isObject(extendedTextMessageData))
    text = extendedTextMessageData.text;

  if (typeof text !== 'string' || !text.trim()) return null;

  return {
    kind: 'text' as const,
    sourceChatId: senderData.chatId,
    idMessage,
    timestamp: timestamp * 1000,
    text,
  };
};
