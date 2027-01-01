import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { credentials, endpoint } from '@/test/api';
import { server } from '@/test/server';

import { notificationApi } from '..';

describe('notificationApi', () => {
  it('receives and acknowledges the same receipt', async () => {
    const signal = new AbortController().signal;
    const receipt = { receiptId: 42, body: { typeWebhook: 'incomingMessageReceived' } };
    server.use(
      http.get(endpoint('receiveNotification'), () => HttpResponse.json(receipt)),
      http.delete(endpoint('deleteNotification') + '/42', () =>
        HttpResponse.json({ result: true }),
      ),
    );

    const received = await notificationApi.receive(credentials, signal);

    expect(received).toEqual(receipt);
    if (received) await notificationApi.acknowledge(credentials, received.receiptId, signal);
  });

  it.each(['', 'null'])('handles an empty queue response "%s"', async body => {
    server.use(http.get(endpoint('receiveNotification'), () => new HttpResponse(body)));

    await expect(
      notificationApi.receive(credentials, new AbortController().signal),
    ).resolves.toBeNull();
  });

  it('rejects an unconfirmed deletion', async () => {
    server.use(
      http.delete(endpoint('deleteNotification') + '/42', () =>
        HttpResponse.json({ result: false }),
      ),
    );

    await expect(
      notificationApi.acknowledge(credentials, 42, new AbortController().signal),
    ).rejects.toThrow('Неожиданный ответ');
  });
});
