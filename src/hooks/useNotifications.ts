import { useEffect, useRef, useState } from 'react';

import type { ICredentials } from '@/api/session/types';
import type { IQueueHealth, IQueueState, NotificationEvent } from '@/services/notifications';
import { startNotifications } from '@/services/notifications';

export const useNotifications = (
  credentials: ICredentials | null,
  apply: (message: NotificationEvent) => void,
) => {
  const [health, report] = useState<IQueueHealth | null>(null);
  const [attempt, setAttempt] = useState(0);
  const queue = useRef<IQueueState>({});

  useEffect(() => {
    if (!credentials) return;
    const controller = new AbortController();
    startNotifications({
      credentials,
      apply,
      queue: queue.current,
      report,
      signal: controller.signal,
    });

    return () => controller.abort();
  }, [credentials, apply, attempt]);

  const resume = () => {
    report({ stopped: false, message: 'Восстанавливаем приём…' });
    setAttempt(value => value + 1);
  };

  return { health, resume };
};
