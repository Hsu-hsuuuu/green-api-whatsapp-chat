import type { FC } from 'react';

import { Avatar } from '@/components/ui/Avatar';
import type { IChat } from '@/store/chat';

import { Empty, List, NumberLabel, Preview, Row, Summary, Unread } from './ChatList.styled';

interface IChatList {
  chats: IChat[];
  disabled: boolean;
  selectedId?: string;
  onSelect: (id: string) => void;
}

export const ChatList: FC<IChatList> = ({ chats, disabled, selectedId, onSelect }) => (
  <List aria-label="Список чатов">
    {!chats.length && <Empty>Нажмите «+», чтобы создать чат.</Empty>}
    {chats.map(chat => {
      const phone = chat.chatId.split('@')[0];
      const last = chat.messages.at(-1);

      return (
        <Row
          disabled={disabled}
          key={chat.chatId}
          aria-current={chat.chatId === selectedId}
          onClick={() => onSelect(chat.chatId)}
        >
          <Avatar phone={phone} />
          <Summary>
            <NumberLabel>+{phone}</NumberLabel>
            <Preview>
              {last?.status === 'rejected' ? 'Не отправлено · ' : ''}
              {last?.text ?? 'Нет сообщений'}
            </Preview>
          </Summary>
          {chat.unreadCount > 0 && (
            <Unread aria-label={`Непрочитанных сообщений: ${chat.unreadCount}`}>
              {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
            </Unread>
          )}
        </Row>
      );
    })}
  </List>
);
