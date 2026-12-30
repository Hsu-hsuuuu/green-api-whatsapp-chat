import type { FC } from 'react';

const paths = {
  pending: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
  read: 'M1 12l5 5L17 6 M10 15l2 2L23 6',
  accepted: 'M3 12l6 6L21 6',
  rejected: 'M12 3 2 21h20L12 3z M12 10v4 M12 17v.1',
  unknown: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 4 3q-1 .5-1 2 M12 17v.1',
};

interface IMessageStatusIcon {
  status: keyof typeof paths;
  label: string;
}

export const MessageStatusIcon: FC<IMessageStatusIcon> = ({ status, label }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label={label}
  >
    <title>{label}</title>
    <path d={paths[status]} />
  </svg>
);
