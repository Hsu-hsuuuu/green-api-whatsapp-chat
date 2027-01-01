import { apiOrigin } from '@/config/api';

export const credentials = { idInstance: '1234567890', apiTokenInstance: 'test-token' };

export const endpoint = (method: string) =>
  `${apiOrigin}/waInstance${credentials.idInstance}/${method}/${credentials.apiTokenInstance}`;
