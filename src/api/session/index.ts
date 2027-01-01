import { apiClient } from '../client';
import type { ICredentials } from './types';
import { checkInstanceState, checkNotificationSettings } from './utils';

export const sessionApi = {
  getStateInstance: (credentials: ICredentials, signal: AbortSignal) =>
    apiClient(credentials, 'getStateInstance', signal),

  getSettings: (credentials: ICredentials, signal: AbortSignal) =>
    apiClient(credentials, 'getSettings', signal),
};

export const verifySession = async (credentials: ICredentials, signal: AbortSignal) => {
  const state = await sessionApi.getStateInstance(credentials, signal);
  checkInstanceState(state);

  signal.throwIfAborted();

  const settings = await sessionApi.getSettings(credentials, signal);
  checkNotificationSettings(settings);
};
