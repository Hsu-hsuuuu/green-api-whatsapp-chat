import { describe, expect, it } from 'vitest';

import App from '@/App';
import { render } from '@/test/utils';

describe('App', () => {
  it('renders the WhatsApp connection heading', () => {
    const { getByRole } = render(<App />);

    expect(getByRole('heading', { name: 'Подключить WhatsApp' })).toBeTruthy();
  });
});
