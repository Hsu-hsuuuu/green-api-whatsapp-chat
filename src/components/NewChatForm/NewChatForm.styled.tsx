import styled from 'styled-components';

export const Form = styled.form`
  display: grid;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 14px;
`;
