import { useMutation } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

import { verifySession } from '@/api/session';
import type { ICredentials } from '@/api/session/types';
import { useSessionStore } from '@/store/session';

interface IAttempt {
  credentials: ICredentials;
  controller: AbortController;
}

export const useSession = () => {
  const isConnected = useSessionStore(state => state.credentials !== null);
  const setCredentials = useSessionStore(state => state.setCredentials);
  const pending = useRef<IAttempt | null>(null);

  useEffect(
    () => () => {
      pending.current?.controller.abort();
      pending.current = null;
      setCredentials(null);
    },
    [setCredentials],
  );

  const { mutate, reset, isPending, error } = useMutation({
    retry: false,
    networkMode: 'always',
    gcTime: 0,
    mutationFn: async (signal: AbortSignal) => {
      const attempt = pending.current;
      if (!attempt || attempt.controller.signal !== signal || signal.aborted) return;
      await verifySession(attempt.credentials, signal);
      if (pending.current === attempt && !signal.aborted) setCredentials(attempt.credentials);
    },
    onSettled: (_data, _error, signal) => {
      if (pending.current?.controller.signal === signal) pending.current = null;
    },
  });

  const connect = (credentials: ICredentials) => {
    if (pending.current || isConnected || isPending) return;
    const controller = new AbortController();
    pending.current = { credentials, controller };
    mutate(controller.signal);
  };

  const disconnect = () => {
    pending.current?.controller.abort();
    pending.current = null;
    reset();
    setCredentials(null);
  };

  return { connect, disconnect, isConnected, isPending, error: error?.message };
};
