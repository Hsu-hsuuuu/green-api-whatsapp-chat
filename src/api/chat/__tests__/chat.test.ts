import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { UnknownSendError } from '@/api/client';
import { credentials, endpoint } from '@/test/api';
import { server } from '@/test/server';

import { chatApi } from '..';

describe('chatApi', () => {
  const chatId = '79000000000@c.us';

  it('checks the recipient using a string chat ID', async () => {
    let body: unknown;

    server.use(
      http.post(endpoint('checkWhatsapp'), async ({ request }) => {
        body = await request.json();

        return HttpResponse.json({ existsWhatsapp: true });
      }),
    );

    await expect(
      chatApi.checkWhatsapp(credentials, chatId, new AbortController().signal),
    ).resolves.toEqual({ chatId });

    expect(body).toEqual({ chatId });
  });

  it('sends multiline text and returns the message ID', async () => {
    const message = 'Привет\n👋';
    let body: unknown;

    server.use(
      http.post(endpoint('sendMessage'), async ({ request }) => {
        body = await request.json();

        return HttpResponse.json({ idMessage: 'abc' });
      }),
    );

    await expect(
      chatApi.sendMessage(credentials, chatId, message, new AbortController().signal),
    ).resolves.toBe('abc');

    expect(body).toEqual({ chatId, message });
  });

  it('reports an uncertain outcome on network failure', async () => {
    server.use(http.post(endpoint('sendMessage'), () => HttpResponse.error()));

    await expect(
      chatApi.sendMessage(credentials, chatId, 'Привет', new AbortController().signal),
    ).rejects.toThrow(UnknownSendError);
  });
});
