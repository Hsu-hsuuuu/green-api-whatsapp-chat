import { useFormik } from 'formik';
import type { FC } from 'react';

import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { TextField } from '@/components/ui/TextField';

import { initialValues } from './initialValues';
import { Form } from './NewChatForm.styled';
import { handlePhonePaste, normalizePhone } from './utils';
import type { INewChatValues } from './validationSchema';
import { validationSchema } from './validationSchema';

interface INewChatForm {
  onCreate: (phone: string) => Promise<void>;
}

export const NewChatForm: FC<INewChatForm> = ({ onCreate }) => {
  const formik = useFormik<INewChatValues>({
    initialValues,
    validationSchema,
    validateOnBlur: false,
    onSubmit: async ({ phone }, helpers) => {
      try {
        await onCreate(normalizePhone(phone.trim()));
      } catch (error) {
        helpers.setFieldError(
          'phone',
          error instanceof Error ? error.message : 'Не удалось проверить номер.',
        );
      }
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <TextField
        {...formik.getFieldProps('phone')}
        type="tel"
        onPaste={event => handlePhonePaste(event, phone => formik.setFieldValue('phone', phone))}
        autoFocus
        autoComplete="off"
        label="Номер WhatsApp"
        placeholder="+7 000 000-00-00"
        required
        disabled={formik.isSubmitting}
        error={formik.submitCount > 0 ? formik.errors.phone : undefined}
      />

      <Button type="submit" isLoading={formik.isSubmitting} loadingText="Проверяем…">
        Создать чат
      </Button>

      {formik.isSubmitting && <Skeleton $height="42px" />}
    </Form>
  );
};
