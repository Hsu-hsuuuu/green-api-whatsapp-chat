import { fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { render } from '@/test/utils';

import { ChatList } from '../ChatList';

describe('ChatList', () => {
  it('shows how to start the first chat', () => {
    const { getByRole } = render(<ChatList chats={[]} disabled={false} onSelect={vi.fn()} />);
    expect(getByRole('navigation').textContent).toContain('создать чат');
  });

  it('highlights the current chat and selects another by ID', () => {
    const chats = ['70000000001', '70000000002'].map((phone, index) => ({
      chatId: phone + '@c.us',
      draft: '',
      revision: 0,
      unreadCount: index === 0 ? 0 : 2,
      messages: [],
    }));
    const onSelect = vi.fn();
    const { getByRole, getByText } = render(
      <ChatList chats={chats} selectedId={chats[0].chatId} disabled={false} onSelect={onSelect} />,
    );
    expect(getByRole('button', { current: true }).textContent).toContain('+70000000001');
    expect(getByText('2').getAttribute('aria-label')).toBe('Непрочитанных сообщений: 2');
    fireEvent.click(getByText('+70000000002'));
    expect(onSelect).toHaveBeenCalledWith(chats[1].chatId);
  });
});
