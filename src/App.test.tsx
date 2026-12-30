import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import App from '@/App';

it('показывает заголовок приложения', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'WhatsApp · GREEN-API' })).toBeTruthy();
});
