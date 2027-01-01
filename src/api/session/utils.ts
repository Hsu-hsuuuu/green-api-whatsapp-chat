import { invalidResponse } from '../client';

export const checkInstanceState = (state: unknown) => {
  if (!state || typeof state !== 'object' || !('stateInstance' in state))
    throw new Error(invalidResponse);

  switch (state.stateInstance) {
    case 'authorized':
      return;
    case 'notAuthorized':
      throw new Error('Свяжите WhatsApp с инстансом в кабинете GREEN-API.');
    case 'starting':
      throw new Error('Инстанс запускается. Попробуйте через несколько минут.');
    case 'blocked':
      throw new Error('Инстанс заблокирован. Обратитесь в поддержку GREEN-API.');
    case 'suspended':
      throw new Error('Работа инстанса приостановлена. Проверьте его статус в кабинете.');
    default:
      throw new Error(invalidResponse);
  }
};

export const checkNotificationSettings = (settings: unknown) => {
  if (
    !settings ||
    typeof settings !== 'object' ||
    !('webhookUrl' in settings) ||
    typeof settings.webhookUrl !== 'string' ||
    !('incomingWebhook' in settings) ||
    typeof settings.incomingWebhook !== 'string'
  ) {
    throw new Error(invalidResponse);
  }

  if (settings.webhookUrl !== '' || settings.incomingWebhook !== 'yes') {
    throw new Error(
      'Включите входящие уведомления и оставьте URL вебхука пустым в настройках инстанса.',
    );
  }
};
