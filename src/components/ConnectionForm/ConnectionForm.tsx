import { useFormik } from 'formik';
import type { FC } from 'react';

import { ChatIcon } from '@/assets/icons';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';

import { Brand, Cancel, Card, ErrorText, Form, Title } from './ConnectionForm.styled';
import { initialValues } from './initialValues';
import type { IConnectionFormValues } from './validationSchema';
import { validationSchema } from './validationSchema';

interface IConnectionForm {
  isLoading: boolean;
  onConnect: (values: IConnectionFormValues) => void;
  onCancel: () => void;
  error?: string;
}

export const ConnectionForm: FC<IConnectionForm> = ({ isLoading, onConnect, onCancel, error }) => {
  const handleSubmit = (values: IConnectionFormValues) => {
    if (isLoading) return;

    onConnect(validationSchema.cast(values));
  };

  const formik = useFormik<IConnectionFormValues>({
    initialValues,
    validationSchema,
    onSubmit: handleSubmit,
  });

  return (
    <Card>
      <Brand>
        <ChatIcon />
        GREEN-API
      </Brand>

      <Title>Подключить WhatsApp</Title>

      <Form onSubmit={formik.handleSubmit} autoComplete="off" noValidate>
        <TextField
          {...formik.getFieldProps('idInstance')}
          label="ID инстанса"
          inputMode="numeric"
          placeholder="Например, 1234567890"
          required
          disabled={isLoading}
          error={formik.touched.idInstance ? formik.errors.idInstance : undefined}
        />
        <TextField
          {...formik.getFieldProps('apiTokenInstance')}
          label="Токен API"
          type="password"
          autoComplete="off"
          placeholder="Введите токен"
          required
          disabled={isLoading}
          error={formik.touched.apiTokenInstance ? formik.errors.apiTokenInstance : undefined}
        />
        {error && <ErrorText role="alert">{error}</ErrorText>}
        <Button type="submit" isLoading={isLoading} loadingText="Подключение…">
          Подключиться
        </Button>
        {isLoading && (
          <Cancel type="button" onClick={onCancel}>
            Отменить
          </Cancel>
        )}
      </Form>
    </Card>
  );
};
