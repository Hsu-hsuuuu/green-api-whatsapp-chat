import { createStore } from 'zustand';

import type { IRecipient } from '@/api/chat/types';
import type { IncomingText } from '@/services/notifications';

export interface IOutgoing {
  direction: 'outgoing';
  id: string;
  text: string;
  timestamp: number;
  status: 'pending' | 'accepted' | 'rejected' | 'unknown';
  idMessage?: string;
  error?: string;
}

export type IMessage =
  IOutgoing | (IncomingText & { direction: 'incoming'; id: string; status?: never; error?: never });

export interface IChat extends IRecipient {
  draft: string;
  revision: number;
  messages: IMessage[];
}

interface IChatStore {
  chats: IChat[];
  selectedId: string | null;
  select: (id: string | null) => void;
  open: (recipient: IRecipient) => void;
  edit: (id: string, draft: string) => void;
  receive: (message: IncomingText) => void;
  append: (id: string, message: IMessage) => void;
  finish: (id: string, message: IOutgoing, revision: number) => void;
}

export const createChatStore = () =>
  createStore<IChatStore>((set, get) => {
    const update = (id: string, change: (chat: IChat) => IChat) =>
      set(({ chats }) => ({
        chats: chats.map(chat => (chat.chatId === id ? change(chat) : chat)),
      }));

    return {
      chats: [],
      selectedId: null,
      select: selectedId => set({ selectedId }),
      open: recipient =>
        set(({ chats }) => {
          const existing = chats.find(
            chat =>
              chat.chatId === recipient.chatId || (recipient.lid && chat.lid === recipient.lid),
          );
          if (existing) return { selectedId: existing.chatId };

          return {
            selectedId: recipient.chatId,
            chats: [{ ...recipient, draft: '', revision: 0, messages: [] }, ...chats],
          };
        }),
      edit: (id, draft) => update(id, chat => ({ ...chat, draft, revision: chat.revision + 1 })),
      receive: message => {
        const { chats, append } = get();
        const chat = chats.find(
          item => item.chatId === message.sourceChatId || item.lid === message.sourceChatId,
        );
        if (!chat || chat.messages.some(item => item.idMessage === message.idMessage)) return;
        append(chat.chatId, {
          ...message,
          direction: 'incoming',
          id: 'incoming-' + message.idMessage,
        });
      },
      append: (id, message) =>
        set(({ chats }) => {
          const chat = chats.find(item => item.chatId === id);
          if (!chat) return {};

          return {
            chats: [
              { ...chat, messages: [...chat.messages, message] },
              ...chats.filter(item => item !== chat),
            ],
          };
        }),
      finish: (id, message, revision) =>
        update(id, chat => ({
          ...chat,
          draft: message.status === 'accepted' && chat.revision === revision ? '' : chat.draft,
          messages: chat.messages.map(item => (item.id === message.id ? message : item)),
        })),
    };
  });
