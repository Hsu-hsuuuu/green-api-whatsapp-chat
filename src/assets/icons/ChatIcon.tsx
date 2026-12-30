import type { SVGProps } from 'react';

export const ChatIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M5 3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 2-3Z" />
    <path d="M21 9v12l-4-3h-6M7 8h7M7 11h4" />
  </svg>
);
