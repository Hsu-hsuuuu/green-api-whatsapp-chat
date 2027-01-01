import { fireEvent, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { chatApi } from '@/api/chat';
import { credentials, endpoint } from '@/test/api';
import { server } from '@/test/server';
import { render } from '@/test/utils';

import { NewChatForm } from '../NewChatForm';

describe('NewChatForm', () => {
  it('rejects an incomplete phone number', async () => {
    const onCreate = vi.fn();
    const { getByText, findByRole } = render(<NewChatForm onCreate={onCreate} />);

    fireEvent.click(getByText('Создать чат'));

    expect((await findByRole('alert')).textContent).toContain('кодом страны');
    expect(onCreate).not.toHaveBeenCalled();
  });

  it('submits the normalized phone number', async () => {
    const onCreate = vi.fn();
    const { getByText, getByLabelText } = render(<NewChatForm onCreate={onCreate} />);

    fireEvent.change(getByLabelText('Номер WhatsApp'), { target: { value: '+7 (900) 000-00-00' } });
    fireEvent.click(getByText('Создать чат'));

    await waitFor(() => expect(onCreate).toHaveBeenCalledWith('79000000000'));
  });

  it('keeps the number when lookup fails', async () => {
    server.use(
      http.post(endpoint('checkWhatsapp'), () => HttpResponse.json({ existsWhatsapp: false })),
    );

    const onCreate = async (phone: string) => {
      await chatApi.checkWhatsapp(credentials, phone + '@c.us', new AbortController().signal);
    };

    const { getByText, getByLabelText, findByRole } = render(<NewChatForm onCreate={onCreate} />);

    fireEvent.paste(getByLabelText('Номер WhatsApp'), {
      clipboardData: { getData: () => '89000000000' },
    });

    fireEvent.click(getByText('Создать чат'));

    expect((await findByRole('alert')).textContent).toContain('Номер не найден');
    expect(getByLabelText('Номер WhatsApp')).toHaveProperty('value', '+79000000000');
  });
});
