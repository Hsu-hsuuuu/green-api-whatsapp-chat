import { fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { IChat } from '@/store/chat';
import { render } from '@/test/utils';

import { Conversation } from '../Conversation';

const createProps = (draft = '', messages: IChat['messages'] = []) => ({
  chat: { chatId: '70000000000@c.us', draft, revision: 0, unreadCount: 0, messages },
  onEdit: vi.fn(),
  onBack: vi.fn(),
  onSend: vi.fn(),
});

describe('Conversation', () => {
  it('renders incoming text literally and shows the outgoing read status', () => {
    const props = createProps('', [
      { id: '1', direction: 'outgoing', text: 'Привет', timestamp: 1000, status: 'read' },
      {
        id: '2',
        direction: 'incoming',
        kind: 'text',
        sourceChatId: '70000000000@c.us',
        idMessage: 'abc',
        text: '<b>Ответ</b>',
        timestamp: 2000,
      },
    ]);

    const { getByRole } = render(<Conversation {...props} />);

    expect(getByRole('log').textContent).toContain('<b>Ответ</b>');
    expect(getByRole('img').getAttribute('aria-label')).toBe('Прочитано');
  });

  it('sends on Enter but keeps Shift+Enter for line breaks', () => {
    const props = createProps('Привет');
    const { getByRole } = render(<Conversation {...props} />);

    fireEvent.keyDown(getByRole('textbox'), { key: 'Enter', shiftKey: true });

    expect(props.onSend).not.toHaveBeenCalled();

    fireEvent.keyDown(getByRole('textbox'), { key: 'Enter' });

    expect(props.onSend).toHaveBeenCalledTimes(1);
  });

  it('blocks blank and oversized drafts', () => {
    const { getByLabelText, rerender, getByRole } = render(
      <Conversation {...createProps('   ')} />,
    );

    expect(getByLabelText('Отправить')).toHaveProperty('disabled', true);

    rerender(<Conversation {...createProps('a'.repeat(20001))} />);

    expect(getByLabelText('Отправить')).toHaveProperty('disabled', true);
    expect(getByRole('alert').textContent).toContain('20000');
  });
});
