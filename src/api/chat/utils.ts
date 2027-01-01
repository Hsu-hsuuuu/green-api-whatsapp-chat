import { invalidResponse, UnknownSendError } from '../client';
import type { IRecipient } from './types';

export const parseRecipient = (body: unknown, chatId: string): IRecipient => {
  if (
    !body ||
    typeof body !== 'object' ||
    !('existsWhatsapp' in body) ||
    typeof body.existsWhatsapp !== 'boolean'
  )
    throw new Error(invalidResponse);
  if (!body.existsWhatsapp)
    throw new Error('Номер не найден в WhatsApp. Проверьте номер и код страны.');
  if (!('chatId' in body) || body.chatId === chatId || body.chatId === '') return { chatId };
  if (typeof body.chatId !== 'string' || !/^\d+@lid$/.test(body.chatId))
    throw new Error(invalidResponse);

  return { chatId, lid: body.chatId };
};

export const parseMessageId = (body: unknown) => {
  if (
    !body ||
    typeof body !== 'object' ||
    !('idMessage' in body) ||
    typeof body.idMessage !== 'string' ||
    !body.idMessage.trim()
  )
    throw new UnknownSendError();

  return body.idMessage;
};
