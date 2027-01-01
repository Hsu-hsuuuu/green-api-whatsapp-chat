import styled from 'styled-components';

export const List = styled.nav`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 8px;
`;

export const Row = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  text-align: left;
  gap: 10px;
  padding: 13px 10px;
  background: transparent;
  border: 0;
  color: inherit;
  border-radius: 14px;
  cursor: pointer;
  &:hover {
    background: ${({ theme }) => theme.colors.field};
  }
  &[aria-current='true'] {
    background: #e8f0ff;
    box-shadow: inset 3px 0 ${({ theme }) => theme.colors.accent};
  }
`;

export const Summary = styled.span`
  display: grid;
  min-width: 0;
  flex: 1;
  gap: 3px;
`;

export const NumberLabel = styled.strong`
  font-size: 14px;
  overflow-wrap: anywhere;
`;

export const Preview = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Empty = styled.p`
  margin: 24px 12px;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
`;

export const Unread = styled.span`
  flex: none;
  min-width: 22px;
  padding: 0 6px;
  border-radius: 12px;
  text-align: center;
  font-size: 12px;
  line-height: 22px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.surface};
  background: ${({ theme }) => theme.colors.accent};
`;
