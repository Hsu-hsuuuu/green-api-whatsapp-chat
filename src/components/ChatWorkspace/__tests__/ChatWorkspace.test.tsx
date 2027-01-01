import { fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { render } from '@/test/utils';

import { ChatWorkspace } from '../ChatWorkspace';

describe('ChatWorkspace', () => {
  it('opens and closes the new chat form', () => {
    const { getByLabelText, queryByLabelText } = render(<ChatWorkspace onDisconnect={vi.fn()} />);

    fireEvent.click(getByLabelText('Новый чат'));

    expect(getByLabelText('Номер WhatsApp')).toHaveProperty('value', '+7');

    fireEvent.click(getByLabelText('Закрыть форму'));

    expect(queryByLabelText('Номер WhatsApp')).toBeNull();
  });

  it('disconnects on logout', () => {
    const onDisconnect = vi.fn();
    const { getByText } = render(<ChatWorkspace onDisconnect={onDisconnect} />);

    fireEvent.click(getByText('Выйти'));

    expect(onDisconnect).toHaveBeenCalledTimes(1);
  });
});
