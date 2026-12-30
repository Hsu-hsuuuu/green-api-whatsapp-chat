import { create } from 'zustand';

import type { ICredentials } from '@/api/session/types';

interface ISessionStore {
  credentials: ICredentials | null;
  setCredentials: (credentials: ICredentials | null) => void;
}

export const useSessionStore = create<ISessionStore>(set => ({
  credentials: null,
  setCredentials: credentials => set({ credentials }),
}));
