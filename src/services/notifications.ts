import { QueueStopError } from '@/api/client';
import { notificationApi } from '@/api/notifications';
import { parseIncoming } from '@/api/notifications/utils';
import type { ICredentials } from '@/api/session/types';

export type NotificationEvent = NonNullable<ReturnType<typeof parseIncoming>>;
export interface IQueueState {
  receiptId?: number;
}
export interface IQueueHealth {
  message: string;
  stopped: boolean;
}

interface IConsumer {
  credentials: ICredentials;
  queue: IQueueState;
  signal: AbortSignal;
  apply: (message: NotificationEvent) => void;
  report: (health: IQueueHealth | null) => void;
}

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>(resolve => {
    const finish = () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', finish);
      resolve();
    };
    const timer = setTimeout(finish, ms);
    signal.addEventListener('abort', finish, { once: true });
  });

const consume = async (
  { credentials, signal, queue, apply, report }: IConsumer,
  api: typeof notificationApi,
) => {
  let failures = 0;
  while (!signal.aborted) {
    try {
      if (queue.receiptId === undefined) {
        const started = Date.now();
        const receipt = await api.receive(credentials, signal);
        if (signal.aborted) return;
        if (!receipt) {
          failures = 0;
          report(null);
          if (Date.now() - started < 500) await wait(500, signal);
          continue;
        }
        const message = parseIncoming(receipt.body, credentials.idInstance);
        if (message) apply(message);
        queue.receiptId = receipt.receiptId;
      }
      if (signal.aborted) return;
      await api.acknowledge(credentials, queue.receiptId, signal);
      if (signal.aborted) return;
      delete queue.receiptId;
      failures = 0;
      report(null);
    } catch (error) {
      if (signal.aborted) return;
      failures += 1;
      if (error instanceof QueueStopError || failures >= 5) {
        const message =
          error instanceof QueueStopError
            ? error.message
            : 'Не удалось восстановить связь с очередью.';
        report({ stopped: true, message: 'Приём остановлен. ' + message });

        return;
      }
      report({ stopped: false, message: 'Приём прерван. Повторяем подключение…' });
      await wait(1000 * 2 ** (failures - 1), signal);
    }
  }
};

// При повторном монтировании ChatWorkspace, в том числе в StrictMode, ждём завершения предыдущего цикла приёма перед запуском нового.
let previous = Promise.resolve();
export const startNotifications = (consumer: IConsumer, api = notificationApi) => {
  previous = previous
    .then(() => consume(consumer, api))
    .catch(() => {
      if (!consumer.signal.aborted)
        consumer.report({ stopped: true, message: 'Приём остановлен. Попробуйте снова.' });
    });
};
