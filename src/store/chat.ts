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
  unreadCount: number;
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

type OutgoingStatus = Extract<NotificationEvent, { kind: 'status' }>['status'];

const applyStatus = (message: IOutgoing, status: OutgoingStatus): IOutgoing => {
  if (message.status === 'read' || message.status === 'rejected') return message;
  if (status === 'read') return { ...message, status: 'read' };

  const error =
    status === 'noAccount'
      ? 'На этом номере нет аккаунта WhatsApp. Проверьте номер.'
      : 'Не удалось отправить сообщение в WhatsApp. Повторите отправку вручную.';

  return { ...message, status: 'rejected', error };
};

const selectChat = (chats: IChat[], selectedId: string | null) => ({
  selectedId,
  chats: chats.map(chat =>
    chat.chatId === selectedId && chat.unreadCount ? { ...chat, unreadCount: 0 } : chat,
  ),
});

export const createChatStore = () =>
  createStore<IChatStore>((set, get) => {
    // Уведомление о статусе может прийти до того, как sendMessage вернёт ID сообщения.
    const earlyStatuses = new Map<string, Map<string, OutgoingStatus>>();
    const update = (id: string, change: (chat: IChat) => IChat) =>
      set(({ chats }) => ({
        chats: chats.map(chat => (chat.chatId === id ? change(chat) : chat)),
      }));

    return {
      chats: [],
      selectedId: null,
      select: selectedId => set(({ chats }) => selectChat(chats, selectedId)),
      open: recipient =>
        set(({ chats }) => {
          const existing = chats.find(
            chat =>
              chat.chatId === recipient.chatId || (recipient.lid && chat.lid === recipient.lid),
          );
          if (existing) return selectChat(chats, existing.chatId);

          return {
            selectedId: recipient.chatId,
            chats: [
              { ...recipient, draft: '', revision: 0, unreadCount: 0, messages: [] },
              ...chats,
            ],
          };
        }),
      edit: (id, draft) => update(id, chat => ({ ...chat, draft, revision: chat.revision + 1 })),
      receive: message => {
        const { chats, append } = get();
        const chat = chats.find(
          item => item.chatId === message.sourceChatId || item.lid === message.sourceChatId,
        );
        if (!chat) return;
        if (message.kind === 'status') {
          const match = chat.messages.find(
            item => item.direction === 'outgoing' && item.idMessage === message.idMessage,
          );
          if (match) {
            update(chat.chatId, current => ({
              ...current,
              messages: current.messages.map(item =>
                item === match && item.direction === 'outgoing'
                  ? applyStatus(item, message.status)
                  : item,
              ),
            }));
          } else if (chat.messages.some(item => item.status === 'pending')) {
            const statuses = earlyStatuses.get(chat.chatId) ?? new Map<string, OutgoingStatus>();
            if (!statuses.has(message.idMessage)) statuses.set(message.idMessage, message.status);
            earlyStatuses.set(chat.chatId, statuses);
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
        set(({ chats, selectedId }) => {
          const chat = chats.find(item => item.chatId === id);
          if (!chat) return {};
          const unreadCount =
            message.direction === 'incoming' && id !== selectedId
              ? chat.unreadCount + 1
              : chat.unreadCount;

          return {
            chats: [
              { ...chat, unreadCount, messages: [...chat.messages, message] },
              ...chats.filter(item => item !== chat),
            ],
          };
        }),
      finish: (id, message, revision) => {
        const status = message.idMessage && earlyStatuses.get(id)?.get(message.idMessage);
        earlyStatuses.delete(id);
        const result = status ? applyStatus(message, status) : message;
        update(id, chat => ({
          ...chat,
          draft:
            (result.status === 'accepted' || result.status === 'read') && chat.revision === revision
              ? ''
              : chat.draft,
          messages: chat.messages.map(item => (item.id === message.id ? result : item)),
        }));
      },
    };
  });
