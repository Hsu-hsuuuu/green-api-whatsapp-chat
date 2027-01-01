import styled from 'styled-components';

export const Card = styled.section`
  display: grid;
  gap: 17px;
  width: min(100%, 382px);
  min-width: 0;
  @media (max-width: 700px) {
    width: min(calc(100% - 32px), 382px);
  }
  padding: clamp(19px, 5vw, 28px);
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 14px 60px #2b487017;
  border-radius: 22px;
  font-size: 14px;
  line-height: 1.45;
`;

export const Brand = styled.div`
  display: flex;
  gap: 9px;
  align-items: center;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
`;

export const Title = styled.h1`
  margin: 0;
  font-size: clamp(21px, 5vw, 24px);
  line-height: 1.25;
  letter-spacing: -0.7px;
`;

export const Form = styled.form`
  display: grid;
  gap: 16px;
  min-width: 0;
`;

export const ErrorText = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.danger};
`;

export const Cancel = styled.button`
  background: none;
  border: 0;
  color: ${({ theme }) => theme.colors.accent};
  min-height: 44px;
  cursor: pointer;
  border-radius: 12px;

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.field};
    text-decoration: underline;
  }
`;
