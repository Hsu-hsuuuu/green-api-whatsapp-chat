import { apiClient, invalidResponse } from '../client';
import type { ICredentials } from '../session/types';
import { parseReceipt } from './utils';

export const notificationApi = {
  receive: async (credentials: ICredentials, signal: AbortSignal) => {
    const body = await apiClient(credentials, 'receiveNotification', signal);

    return parseReceipt(body);
  },

  acknowledge: async (credentials: ICredentials, receiptId: number, signal: AbortSignal) => {
    const body = await apiClient(credentials, 'deleteNotification', signal, receiptId);

    if (!body || typeof body !== 'object' || !('result' in body) || body.result !== true)
      throw new Error(invalidResponse);
  },
};
