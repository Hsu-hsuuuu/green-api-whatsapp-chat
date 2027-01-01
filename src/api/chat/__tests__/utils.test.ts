import { describe, expect, it } from 'vitest';

import { UnknownSendError } from '@/api/client';

import { parseMessageId, parseRecipient } from '../utils';

describe('parseRecipient', () => {
  const chatId = '70000000000@c.us';

  it('links the verified phone to its WhatsApp LID', () => {
    expect(parseRecipient({ existsWhatsapp: true, chatId: '42@lid' }, chatId)).toEqual({
      chatId,
      lid: '42@lid',
    });
  });

  it('rejects an unconfirmed recipient', () => {
    expect(() => parseRecipient({ existsWhatsapp: false }, chatId)).toThrow('Номер не найден');
  });
});

describe('parseMessageId', () => {
  it('requires a nonempty message ID to confirm sending', () => {
    expect(parseMessageId({ idMessage: 'abc' })).toBe('abc');
    expect(() => parseMessageId({ idMessage: ' ' })).toThrow(UnknownSendError);
  });
});
