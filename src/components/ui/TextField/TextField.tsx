import type { ComponentPropsWithRef, FC } from 'react';
import { useId } from 'react';

import { ErrorText, Field, Input, Label } from './TextField.styled';

interface ITextField extends ComponentPropsWithRef<'input'> {
  label: string;
  error?: string;
}

export const TextField: FC<ITextField> = ({ label, error, id, ...props }) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = inputId + '-error';

  return (
    <Field>
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        {...props}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : props['aria-describedby']}
      />

      {error && (
        <ErrorText role="alert" id={errorId}>
          {error}
        </ErrorText>
      )}
    </Field>
  );
};
