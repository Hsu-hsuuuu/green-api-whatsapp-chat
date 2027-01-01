import styled from 'styled-components';

export const Workspace = styled.section<{ $active: boolean }>`
  width: min(100%, 1120px);
  height: min(860px, calc(100dvh - 32px));
  min-height: 0;
  display: grid;
  grid-template-columns: clamp(270px, 31%, 340px) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  &:has(> section) {
    grid-template-rows: auto minmax(0, 1fr);
  }
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 14px 60px #2b487017;
  @media (max-width: 700px) {
    height: 100dvh;
    border-radius: 0;
    grid-template-columns: minmax(0, 1fr);
    > aside {
      display: ${({ $active }) => ($active ? 'none' : 'flex')};
    }
    > article {
      display: ${({ $active }) => ($active ? 'flex' : 'none')};
    }
  }
`;

export const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: auto;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  min-height: 74px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Title = styled.h1`
  font-size: 23px;
  margin: 0;
  letter-spacing: -0.7px;
`;

export const Add = styled.button`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 0;
  background: ${({ theme }) => theme.colors.accent};
  color: white;
  cursor: pointer;
  position: relative;
  padding: 0;
  flex-shrink: 0;

  &::before,
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    margin: auto;
    width: 18px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
  }

  &::after {
    transform: rotate(90deg);
  }

  &[aria-expanded='true']::before {
    transform: rotate(45deg);
  }

  &[aria-expanded='true']::after {
    transform: rotate(135deg);
  }
`;

export const Footer = styled.footer`
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 14px;
  &::before {
    content: '';
    background: #128461;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
`;

export const Logout = styled.button`
  margin-left: auto;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 10px;
  color: ${({ theme }) => theme.colors.muted};
`;

export const Welcome = styled.article`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 16px;
  background: linear-gradient(130deg, #d1eeed, #e0e6ff);
  color: #345375;
`;

export const Notice = styled.section`
  grid-column: 1/-1;
  padding: 10px 14px;
  font-size: 14px;
  background: #fff1d2;
  color: #663c09;
`;

export const Resume = styled.button`
  cursor: pointer;
  color: inherit;
  background: none;
  border: none;
  text-decoration: underline;
  font-weight: 600;
`;
