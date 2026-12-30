import { apiOrigin } from '@/config/api';

import { instanceIdPattern, tokenPattern } from './session/credentials';
import type { ICredentials } from './session/types';

export const invalidResponse = 'Неожиданный ответ GREEN-API. Повторите попытку позже.';
const invalidCredentials = 'Проверьте ID инстанса и токен API.';

const safeRequestError = (error: unknown, signal: AbortSignal, timeout: AbortSignal) => {
  if (signal.aborted) return new Error('Подключение отменено.');
  if (timeout.aborted) return new Error('GREEN-API не ответил вовремя. Повторите попытку.');
  if (error instanceof SyntaxError) return new Error(invalidResponse);
  return new Error('Нет связи с GREEN-API. Проверьте сеть и адрес API в кабинете.');
};

export const apiClient = async (
  { idInstance, apiTokenInstance }: ICredentials,
  method: 'getStateInstance' | 'getSettings',
  signal: AbortSignal,
) => {
  if (!instanceIdPattern.test(idInstance) || !tokenPattern.test(apiTokenInstance)) {
    throw new Error(invalidCredentials);
  }

  const url = `${apiOrigin}/waInstance${idInstance}/${method}/${encodeURIComponent(apiTokenInstance)}`;
  const timeout = AbortSignal.timeout(15000);
  const requestSignal = AbortSignal.any([signal, timeout]);
  let response: Response;
  let body: unknown;

  try {
    response = await fetch(url, {
      signal: requestSignal,
      redirect: 'error',
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (response.ok) body = await response.json();
  } catch (error) {
    throw safeRequestError(error, signal, timeout);
  }

  if ([400, 401, 403, 404].includes(response.status)) throw new Error(invalidCredentials);
  if (response.status === 429) throw new Error('Слишком много запросов. Попробуйте позже.');
  if (!response.ok) throw new Error('Сервис GREEN-API недоступен. Повторите попытку позже.');
  return body;
};
