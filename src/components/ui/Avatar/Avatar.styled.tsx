import styled from 'styled-components';
const tones = ['#e0dcff', '#c9eee4', '#ffe2d0', '#d5e7ff'];

export const Circle = styled.span<{ $tone: number }>`
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  font-weight: 600;
  background: ${({ $tone }) => tones[$tone]};
`;
