import { fireEvent, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { render } from '@/test/utils';

import { ConnectionForm } from '../ConnectionForm';

const createProps = () => ({ isLoading: false, onConnect: vi.fn(), onCancel: vi.fn() });

describe('ConnectionForm', () => {
  it('renders empty credentials and masks the token', () => {
    const { getByLabelText } = render(<ConnectionForm {...createProps()} />);

    expect(getByLabelText('ID инстанса')).toHaveProperty('value', '');
    expect(getByLabelText('Токен API')).toHaveProperty('value', '');
    expect(getByLabelText('Токен API')).toHaveProperty('type', 'password');
  });

  it('blocks submission and shows errors for missing credentials', async () => {
    const props = createProps();
    const { getByText, findByText } = render(<ConnectionForm {...props} />);

    fireEvent.click(getByText('Подключиться'));

    await findByText('Введите ID инстанса');
    await findByText('Введите токен API');

    expect(props.onConnect).not.toHaveBeenCalled();
  });

  it('submits trimmed credentials', async () => {
    const props = createProps();
    const { getByLabelText, getByText } = render(<ConnectionForm {...props} />);

    fireEvent.change(getByLabelText('ID инстанса'), { target: { value: ' 12345 ' } });
    fireEvent.change(getByLabelText('Токен API'), { target: { value: ' test-token ' } });
    fireEvent.click(getByText('Подключиться'));

    await waitFor(() =>
      expect(props.onConnect).toHaveBeenCalledWith({
        idInstance: '12345',
        apiTokenInstance: 'test-token',
      }),
    );
  });

  it('disables submission and allows cancellation while connecting', () => {
    const props = createProps();
    const { getByText } = render(<ConnectionForm {...props} isLoading />);

    expect(getByText('Подключение…')).toHaveProperty('disabled', true);

    fireEvent.click(getByText('Отменить'));

    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });

  it('shows the connection error', () => {
    const error = 'Нет связи с GREEN-API';
    const { getByText } = render(<ConnectionForm {...createProps()} error={error} />);

    expect(getByText(error).getAttribute('role')).toBe('alert');
  });
});
