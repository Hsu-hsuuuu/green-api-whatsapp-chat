import * as Yup from 'yup';

export const normalizePhone = (value: string) => value.replace(/[ ()-]/g, '').replace(/^\+/, '');

export const validationSchema = Yup.object({
  phone: Yup.string()
    .trim()
    .required('Введите номер телефона')
    .test('phone', 'Введите международный номер с кодом страны', value => {
      if (!value) return false;

      return /^\+?[\d ()-]+$/.test(value) && /^[1-9]\d{6,14}$/.test(normalizePhone(value));
    }),
});
export type INewChatValues = Yup.InferType<typeof validationSchema>;
