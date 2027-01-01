import { describe, expect, it } from 'vitest';

import { QueueStopError } from '@/api/client';

import { parseIncoming, parseReceipt } from '../utils';

describe('parseReceipt', () => {
  it('distinguishes an empty queue from an invalid receipt', () => {
    expect(parseReceipt(null)).toBeNull();
    expect(() => parseReceipt({ receiptId: 0, body: {} })).toThrow();
  });
});

describe('parseIncoming', () => {
  const event = { instanceData: { idInstance: 123 }, idMessage: 'abc' };
  const chatId = '70000000000@c.us';
  it.each([
    { typeMessage: 'textMessage', textMessageData: { textMessage: 'Привет' } },
    { typeMessage: 'extendedTextMessage', extendedTextMessageData: { text: 'Привет' } },
  ])('extracts $typeMessage and converts seconds to milliseconds', messageData => {
    expect(
      parseIncoming(
        {
          ...event,
          typeWebhook: 'incomingMessageReceived',
          senderData: { chatId },
          timestamp: 10,
          messageData,
        },
        '123',
      ),
    ).toEqual({
      kind: 'text',
      sourceChatId: chatId,
      idMessage: 'abc',
      text: 'Привет',
      timestamp: 10000,
    });
  });

  it.each(['read', 'failed', 'noAccount'])('matches %s to the outgoing message', status => {
    expect(
      parseIncoming({ ...event, typeWebhook: 'outgoingMessageStatus', chatId, status }, '123'),
    ).toEqual({ kind: 'status', sourceChatId: chatId, idMessage: 'abc', status });
  });

  it('stops on a different instance', () => {
    expect(() => parseIncoming(event, '456')).toThrow(QueueStopError);
  });
});
