import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '@/App';

describe('App', () => {
  it('renders the WhatsApp connection heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Подключить WhatsApp' })).toBeTruthy();
  });
});
