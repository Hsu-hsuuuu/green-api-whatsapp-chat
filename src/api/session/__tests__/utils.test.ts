import { describe, expect, it } from 'vitest';

import { checkInstanceState, checkNotificationSettings } from '../utils';

describe('checkInstanceState', () => {
  it('accepts an authorized instance', () => {
    expect(() => checkInstanceState({ stateInstance: 'authorized' })).not.toThrow();
  });

  it('requests authorization for an unlinked instance', () => {
    expect(() => checkInstanceState({ stateInstance: 'notAuthorized' })).toThrow(
      'Свяжите WhatsApp',
    );
  });
});
describe('checkNotificationSettings', () => {
  it('requires incoming notifications and an empty webhook URL', () => {
    expect(() =>
      checkNotificationSettings({ incomingWebhook: 'yes', webhookUrl: '' }),
    ).not.toThrow();
    expect(() => checkNotificationSettings({ incomingWebhook: 'no', webhookUrl: '' })).toThrow();
    expect(() =>
      checkNotificationSettings({ incomingWebhook: 'yes', webhookUrl: 'https://example.com' }),
    ).toThrow();
  });
});
