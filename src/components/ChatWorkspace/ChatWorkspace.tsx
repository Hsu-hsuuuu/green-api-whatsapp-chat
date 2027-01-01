import type { FC } from 'react';
import { useState } from 'react';

import { ChatIcon } from '@/assets/icons';
import { ChatList } from '@/components/ChatList';
import { Conversation } from '@/components/Conversation';
import { NewChatForm } from '@/components/NewChatForm';
import { useChats } from '@/hooks/useChats';

import {
  Add,
  Footer,
  Header,
  Logout,
  Notice,
  Resume,
  Sidebar,
  Title,
  Welcome,
  Workspace,
} from './ChatWorkspace.styled';

interface IChatWorkspace {
  onDisconnect: () => void;
}

export const ChatWorkspace: FC<IChatWorkspace> = ({ onDisconnect }) => {
  const [creating, setCreating] = useState(false);
  const {
    notifications: { health, resume },
    chats,
    selected,
    select,
    createChat,
    edit,
    sendDraft,
    isChecking,
  } = useChats();

  const handleCreate = async (phone: string) => {
    await createChat(phone);
    setCreating(false);
  };

  return (
    <Workspace $active={Boolean(selected)}>
      {health && (
        <Notice role="status">
          {health.message}
          {health.stopped && <Resume onClick={resume}>Возобновить</Resume>}
        </Notice>
      )}
      <Sidebar>
        <Header>
          <Title>Чаты</Title>
          <Add
            aria-label={creating ? 'Закрыть форму' : 'Новый чат'}
            aria-expanded={creating}
            disabled={isChecking}
            onClick={() => setCreating(!creating)}
          />
        </Header>
        {creating && <NewChatForm onCreate={handleCreate} />}
        <ChatList
          disabled={isChecking}
          chats={chats}
          selectedId={selected?.chatId}
          onSelect={id => {
            setCreating(false);
            select(id);
          }}
        />
        <Footer>
          WhatsApp<Logout onClick={onDisconnect}>Выйти</Logout>
        </Footer>
      </Sidebar>
      {selected ? (
        <Conversation
          key={selected.chatId}
          chat={selected}
          onBack={() => select(null)}
          onEdit={draft => edit(selected.chatId, draft)}
          onSend={sendDraft}
        />
      ) : (
        <Welcome>
          <ChatIcon width={54} height={54} />
          Выберите чат или создайте новый
        </Welcome>
      )}
    </Workspace>
  );
};
