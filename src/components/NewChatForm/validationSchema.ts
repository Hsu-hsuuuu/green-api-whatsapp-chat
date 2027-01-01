import * as Yup from 'yup';

import { normalizePhone } from './utils';

export const validationSchema = Yup.object({
  phone: Yup.string()
    .trim()
    .required('Введите номер телефона')
    .test('phone', 'Введите международный номер с кодом страны', value => {
      if (!value) return false;

      if (value.startsWith('+7'))
        return /^\+7[\d ()-]+$/.test(value) && normalizePhone(value).length === 11;

      return /^\+?[\d ()-]+$/.test(value) && /^[1-9]\d{6,14}$/.test(normalizePhone(value));
    }),
});

export type INewChatValues = Yup.InferType<typeof validationSchema>;
