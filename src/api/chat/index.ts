import { apiClient } from '../client';
import type { ICredentials } from '../session/types';
import { parseMessageId, parseRecipient } from './utils';

export const chatApi = {
  checkWhatsapp: async (credentials: ICredentials, chatId: string, signal: AbortSignal) => {
    const body = await apiClient(credentials, 'checkWhatsapp', signal, { chatId });

    return parseRecipient(body, chatId);
  },
  sendMessage: async (
    credentials: ICredentials,
    chatId: string,
    message: string,
    signal: AbortSignal,
  ) => {
    const body = await apiClient(credentials, 'sendMessage', signal, { chatId, message });

    return parseMessageId(body);
  },
};
