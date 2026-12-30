import * as Yup from 'yup';

import { instanceIdPattern, tokenPattern } from '@/api/session/credentials';

export const validationSchema = Yup.object({
  idInstance: Yup.string()
    .trim()
    .required('Введите ID инстанса')
    .matches(instanceIdPattern, 'ID должен содержать только цифры'),
  apiTokenInstance: Yup.string()
    .trim()
    .required('Введите токен API')
    .matches(
      tokenPattern,
      'Проверьте токен: допустимы латинские буквы, цифры, дефис и подчёркивание',
    ),
});

export type IConnectionFormValues = Yup.InferType<typeof validationSchema>;
