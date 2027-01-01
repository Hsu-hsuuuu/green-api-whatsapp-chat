import { apiOrigin } from '@/config/api';

import { instanceIdPattern, tokenPattern } from './session/credentials';
import type { ICredentials } from './session/types';

export class QueueStopError extends Error {}

export class UnknownSendError extends Error {
  constructor() {
    super('Отправка не подтверждена. Повтор может создать дубликат.');
  }
}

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
  method:
    | 'getStateInstance'
    | 'getSettings'
    | 'checkWhatsapp'
    | 'sendMessage'
    | 'receiveNotification'
    | 'deleteNotification',
  signal: AbortSignal,
  data?: { chatId: string; message?: string } | number,
) => {
  if (!instanceIdPattern.test(idInstance) || !tokenPattern.test(apiTokenInstance)) {
    throw new Error(invalidCredentials);
  }

  const receiving = method === 'receiveNotification';
  const deleting = method === 'deleteNotification';
  const payload = typeof data === 'object' ? data : undefined;
  const suffix = receiving ? '?receiveTimeout=10' : deleting ? '/' + data : '';
  const url = `${apiOrigin}/waInstance${idInstance}/${method}/${encodeURIComponent(apiTokenInstance)}${suffix}`;
  const timeout = AbortSignal.timeout(receiving ? 30000 : 15000);
  const requestSignal = AbortSignal.any([signal, timeout]);
  let response: Response;
  let body: unknown;

  try {
    response = await fetch(url, {
      method: deleting ? 'DELETE' : payload ? 'POST' : 'GET',
      headers: payload ? { 'Content-Type': 'application/json' } : undefined,
      body: payload ? JSON.stringify(payload) : undefined,
      signal: requestSignal,
      redirect: 'error',
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (response.ok) {
      const raw = await response.text();
      body = receiving && raw === '' ? null : JSON.parse(raw);
    }
  } catch (error) {
    const failure =
      method === 'sendMessage' ? new UnknownSendError() : safeRequestError(error, signal, timeout);
    throw failure;
  }

  if (
    (receiving || deleting) &&
    response.status >= 400 &&
    response.status < 500 &&
    response.status !== 408
  ) {
    if (response.status === 429)
      throw new QueueStopError('Лимит запросов. Возобновите приём позже.');
    throw new QueueStopError('Проверьте доступ и настройки инстанса в кабинете GREEN-API.');
  }
  if (method === 'sendMessage' && (response.status >= 500 || response.status === 408))
    throw new UnknownSendError();
  if (response.status === 400 && payload) throw new Error('Проверьте номер и данные запроса.');
  if ([400, 401, 403, 404].includes(response.status)) throw new Error(invalidCredentials);
  if (response.status === 429) throw new Error('Слишком много запросов. Попробуйте позже.');
  if (!response.ok) throw new Error('Сервис GREEN-API недоступен. Повторите попытку позже.');

  return body;
};
