import styled from 'styled-components';

export const Container = styled.main`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  min-height: 100dvh;
  padding: 16px;
  @media (max-width: 700px) {
    padding: 0;
  }
  background:
    radial-gradient(ellipse at 98% 0%, #e0e6ff, transparent 63%),
    radial-gradient(ellipse at 0% 100%, #d1eeed, transparent 70%),
    ${({ theme }) => theme.colors.background};
`;
