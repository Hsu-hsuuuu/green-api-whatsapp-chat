import type { ComponentPropsWithoutRef, FC } from 'react';

import { Spinner, StyledButton } from './Button.styled';

interface IButton extends ComponentPropsWithoutRef<'button'> {
  isLoading?: boolean;
  loadingText?: string;
}

export const Button: FC<IButton> = ({
  type = 'button',
  isLoading = false,
  loadingText,
  children,
  ...props
}) => {
  if (isLoading) {
    return (
      <StyledButton {...props} type={type} disabled aria-busy="true">
        <Spinner aria-hidden="true" />
        {loadingText ?? children}
      </StyledButton>
    );
  }

  return (
    <StyledButton {...props} type={type}>
      {children}
    </StyledButton>
  );
};
