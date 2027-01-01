import type { FC, KeyboardEventHandler } from 'react';
import { useLayoutEffect, useRef, useState } from 'react';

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
  Latest,
  Meta,
  Panel,
  Timeline,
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

  const [following, setFollowing] = useState(true);

  const scrollToLatest = () => {
    const list = history.current;
    if (list) list.scrollTop = list.scrollHeight;
  };

  useLayoutEffect(() => {
    if (following) scrollToLatest();
  }, [messages, following, tooLong]);

  const handleScroll = () => {
    const list = history.current;
    if (list) setFollowing(list.scrollHeight - list.clientHeight - list.scrollTop <= 24);
  };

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
      <Timeline>
        <History
          tabIndex={0}
          onScroll={handleScroll}
          ref={history}
          role="log"
          aria-label="Переписка"
        >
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
        {!following && (
          <Latest
            type="button"
            onClick={() => {
              scrollToLatest();
              history.current?.focus({ preventScroll: true });
            }}
          >
            К последним ↓
          </Latest>
        )}
      </Timeline>
      <Composer
        onSubmit={event => {
          event.preventDefault();
          setFollowing(true);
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
          aria-describedby={tooLong ? 'message-limit' : undefined}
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
        {tooLong && (
          <Warning id="message-limit" role="alert">
            Максимум {maxMessageLength} символов
          </Warning>
        )}
      </Composer>
    </Panel>
  );
};
