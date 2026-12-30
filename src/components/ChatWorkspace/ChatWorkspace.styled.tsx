import styled from 'styled-components';

export const Panel = styled.section`
  display: grid;
  gap: 20px;
  width: min(100%, 382px);
  background: ${({ theme }) => theme.colors.surface};
  padding: 28px;
  border-radius: 22px;
  box-shadow: 0 14px 60px #2b487017;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 24px;
`;

export const Status = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
`;
