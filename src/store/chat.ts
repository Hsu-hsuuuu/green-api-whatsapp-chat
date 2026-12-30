import { createStore } from 'zustand';

import type { IRecipient } from '@/api/chat/types';
import type { NotificationEvent } from '@/services/notifications';

export interface IOutgoing {
  direction: 'outgoing';
  id: string;
  text: string;
  timestamp: number;
  status: 'read' | 'pending' | 'accepted' | 'rejected' | 'unknown';
  idMessage?: string;
  error?: string;
}

export type IMessage =
  | IOutgoing
  | (Extract<NotificationEvent, { kind: 'text' }> & {
      direction: 'incoming';
      id: string;
      status?: never;
      error?: never;
    });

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
  receive: (message: NotificationEvent) => void;
  append: (id: string, message: IMessage) => void;
  finish: (id: string, message: IOutgoing, revision: number) => void;
}

export const createChatStore = () =>
  createStore<IChatStore>((set, get) => {
    // Уведомление о прочтении может прийти до того, как sendMessage вернёт ID сообщения.
    const earlyReads = new Map<string, Set<string>>();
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
        if (!chat) return;
        if (message.kind === 'read') {
          const match = chat.messages.find(
            item => item.direction === 'outgoing' && item.idMessage === message.idMessage,
          );
          if (match) {
            update(chat.chatId, current => ({
              ...current,
              messages: current.messages.map(item =>
                item === match && item.direction === 'outgoing'
                  ? { ...item, status: 'read' }
                  : item,
              ),
            }));
          } else if (chat.messages.some(item => item.status === 'pending')) {
            const ids = earlyReads.get(chat.chatId) ?? new Set<string>();
            ids.add(message.idMessage);
            earlyReads.set(chat.chatId, ids);
          }

          return;
        }
        if (chat.messages.some(item => item.idMessage === message.idMessage)) return;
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
      finish: (id, message, revision) => {
        const read = message.idMessage && earlyReads.get(id)?.has(message.idMessage);
        earlyReads.delete(id);
        const result: IOutgoing = read ? { ...message, status: 'read' } : message;
        update(id, chat => ({
          ...chat,
          draft: message.status === 'accepted' && chat.revision === revision ? '' : chat.draft,
          messages: chat.messages.map(item => (item.id === message.id ? result : item)),
        }));
      },
    };
  });
