import type { FC, KeyboardEventHandler } from 'react';
import { useEffect, useRef } from 'react';

import { MessageStatusIcon } from '@/assets/icons';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { maxMessageLength } from '@/hooks/useChats';
import type { IChat } from '@/store/chat';

import { statuses, time } from './consts';
import {
  Back,
  Bubble,
  Composer,
  Header,
  Hint,
  History,
  Input,
  Meta,
  Panel,
  Warning,
} from './Conversation.styled';

interface IConversation {
  chat: IChat;
  onBack: () => void;
  onEdit: (draft: string) => void;
  onSend: () => void;
}

export const Conversation: FC<IConversation> = ({ chat, onBack, onEdit, onSend }) => {
  const { chatId, draft, messages } = chat;
  const phone = chatId.split('@')[0];
  const history = useRef<HTMLDivElement>(null);
  const pending = messages.some(message => message.status === 'pending');
  const tooLong = draft.length > maxMessageLength;

  useEffect(() => {
    const list = history.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  const handleKeyDown: KeyboardEventHandler<HTMLTextAreaElement> = event => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (!event.repeat && !pending && !tooLong && draft.trim())
      event.currentTarget.form?.requestSubmit();
  };

  return (
    <Panel>
      <Header>
        <Back aria-label="Назад к чатам" onClick={onBack}>
          ←
        </Back>
        <Avatar phone={phone} />+{phone}
      </Header>
      <History ref={history} role="log" aria-label="Переписка">
        {!messages.length && <Hint>Напишите первое сообщение</Hint>}
        {messages.map(({ id, text, timestamp, status, error, direction }) => (
          <Bubble key={id} $incoming={direction === 'incoming'}>
            {text}
            <Meta>
              {time.format(timestamp)}
              {status && <MessageStatusIcon status={status} label={statuses[status]} />}
            </Meta>
            {error && <Warning role="alert">{error}</Warning>}
          </Bubble>
        ))}
      </History>
      <Composer
        onSubmit={event => {
          event.preventDefault();
          onSend();
        }}
      >
        <Input
          rows={2}
          onKeyDown={handleKeyDown}
          placeholder="Сообщение"
          aria-label="Сообщение"
          value={draft}
          aria-invalid={tooLong}
          onChange={event => onEdit(event.target.value)}
        />
        <Button
          type="submit"
          disabled={!draft.trim() || tooLong}
          isLoading={pending}
          loadingText="…"
          aria-label="Отправить"
        >
          ↑
        </Button>
        {tooLong && <Warning role="alert">Максимум {maxMessageLength} символов</Warning>}
      </Composer>
    </Panel>
  );
};
