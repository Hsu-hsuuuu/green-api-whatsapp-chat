import type { FC } from 'react';

import { Button } from '@/components/ui/Button';

import { Panel, Status, Title } from './ChatWorkspace.styled';

interface IChatWorkspace {
  onDisconnect: () => void;
}

export const ChatWorkspace: FC<IChatWorkspace> = ({ onDisconnect }) => (
  <Panel>
    <Title>Чаты</Title>
    <Status role="status">WhatsApp подключён. Чатов пока нет.</Status>
    <Button onClick={onDisconnect}>Выйти</Button>
  </Panel>
);
