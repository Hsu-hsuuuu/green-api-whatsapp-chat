import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { credentials, endpoint } from '@/test/api';
import { server } from '@/test/server';

import { verifySession } from '..';

describe('verifySession', () => {
  it('checks authorization and notification settings', async () => {
    const requests: string[] = [];
    server.use(
      http.get(endpoint('getStateInstance'), () => {
        requests.push('state');

        return HttpResponse.json({ stateInstance: 'authorized' });
      }),
      http.get(endpoint('getSettings'), () => {
        requests.push('settings');

        return HttpResponse.json({ incomingWebhook: 'yes', webhookUrl: '' });
      }),
    );
    await verifySession(credentials, new AbortController().signal);
    expect(requests).toEqual(['state', 'settings']);
  });

  it('shows a safe error for invalid credentials', async () => {
    server.use(
      http.get(endpoint('getStateInstance'), () => new HttpResponse(null, { status: 401 })),
    );

    await expect(verifySession(credentials, new AbortController().signal)).rejects.toThrow(
      'Проверьте ID инстанса и токен API.',
    );
  });
});
