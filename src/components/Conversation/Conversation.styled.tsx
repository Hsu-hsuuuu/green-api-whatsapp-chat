import styled from 'styled-components';

export const Panel = styled.article`
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: linear-gradient(130deg, #d1eeed, #e0e6ff);
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  min-height: 74px;
  background: white;
  font-weight: 600;
  overflow-wrap: anywhere;
`;

export const Back = styled.button`
  display: none;
  background: none;
  border: 0;
  cursor: pointer;
  font-size: 22px;
  @media (max-width: 700px) {
    display: block;
  }
`;

export const History = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  flex: 1;
  overflow: auto;
  padding: 20px;
`;

export const Hint = styled.p`
  margin: auto;
  text-align: center;
  color: #345375;
`;

export const Bubble = styled.div<{ $incoming: boolean }>`
  align-self: ${({ $incoming }) => ($incoming ? 'flex-start' : 'flex-end')};
  max-width: 85%;
  padding: 12px 16px;
  border-radius: 18px 18px ${({ $incoming }) => ($incoming ? '18px 4px' : '4px 18px')};
  background: ${({ $incoming }) => ($incoming ? 'white' : '#2257c7')};
  color: ${({ $incoming }) => ($incoming ? '#172945' : 'white')};
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export const Meta = styled.small`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  margin-top: 6px;
  opacity: 0.88;
`;

export const Composer = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 14px;
  background: white;
`;

export const Input = styled.textarea`
  resize: none;
  width: 100%;
  border: 1px solid #ccd7e6;
  border-radius: 14px;
  padding: 10px;
  font: inherit;
`;

export const Warning = styled.p`
  grid-column: 1/-1;
  color: #871b26;
  background: #fff0ee;
  border-radius: 8px;
  padding: 8px;
  margin: 6px 0 0;
  font-size: 14px;
`;
