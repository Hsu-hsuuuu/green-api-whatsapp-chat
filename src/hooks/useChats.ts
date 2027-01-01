import { useMutation } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useStore } from 'zustand';

import { chatApi } from '@/api/chat';
import { UnknownSendError } from '@/api/client';
import type { IOutgoing } from '@/store/chat';
import { createChatStore } from '@/store/chat';
import { useSessionStore } from '@/store/session';

import { useNotifications } from './useNotifications';

export const maxMessageLength = 20000;

export const useChats = () => {
  const credentials = useSessionStore(state => state.credentials);
  const [store] = useState(createChatStore);
  const { chats, selectedId, select, open, edit, append, finish, receive } = useStore(store);
  const notifications = useNotifications(credentials, receive);
  const selected = chats.find(chat => chat.chatId === selectedId);
  const lookup = useRef<AbortController | null>(null);
  const [sending] = useState(() => new Map<string, AbortController>());

  useEffect(
    () => () => {
      lookup.current?.abort();
      sending.forEach(controller => controller.abort());
      sending.clear();
    },
    [sending],
  );

  const check = useMutation({
    retry: false,
    networkMode: 'always',
    gcTime: 0,
    mutationFn: async (chatId: string) => {
      const controller = new AbortController();
      lookup.current = controller;
      try {
        if (!credentials) throw new Error('Сессия завершена.');
        const recipient = await chatApi.checkWhatsapp(credentials, chatId, controller.signal);
        if (!controller.signal.aborted) open(recipient);
      } finally {
        if (lookup.current === controller) lookup.current = null;
      }
    },
  });

  const createChat = async (phone: string) => {
    if (check.isPending || lookup.current) throw new Error('Проверка уже выполняется.');
    const chatId = phone + '@c.us';
    if (chats.some(chat => chat.chatId === chatId)) {
      select(chatId);

      return;
    }
    await check.mutateAsync(chatId);
  };

  const send = useMutation({
    retry: false,
    networkMode: 'always',
    gcTime: 0,
    mutationFn: async ({
      chatId,
      message,
      revision,
      signal,
    }: {
      chatId: string;
      message: IOutgoing;
      revision: number;
      signal: AbortSignal;
    }) => {
      try {
        if (!credentials) throw new Error('Сессия завершена.');
        const idMessage = await chatApi.sendMessage(credentials, chatId, message.text, signal);
        if (!signal.aborted)
          finish(chatId, { ...message, idMessage, status: 'accepted' }, revision);
      } catch (error) {
        if (signal.aborted) return;
        finish(
          chatId,
          {
            ...message,
            status: error instanceof UnknownSendError ? 'unknown' : 'rejected',
            error: error instanceof Error ? error.message : 'Не удалось отправить сообщение.',
          },
          revision,
        );
      } finally {
        sending.delete(chatId);
      }
    },
  });

  const sendDraft = () => {
    if (!selected) return;
    const { chatId, draft, revision } = selected;
    if (!draft.trim() || draft.length > maxMessageLength || sending.has(chatId)) return;
    const controller = new AbortController();
    sending.set(chatId, controller);
    const message: IOutgoing = {
      id: crypto.randomUUID(),
      direction: 'outgoing',
      timestamp: Date.now(),
      text: draft,
      status: 'pending',
    };
    append(chatId, message);
    send.mutate({ chatId, message, revision, signal: controller.signal });
  };

  return {
    notifications,
    chats,
    selected,
    select,
    createChat,
    edit,
    sendDraft,
    isChecking: check.isPending,
  };
};
