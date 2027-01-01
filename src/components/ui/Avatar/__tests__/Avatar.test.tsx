import { describe, expect, it } from 'vitest';

import { render } from '@/test/utils';

import { Avatar } from '../Avatar';

describe('Avatar', () => {
  it('shows the last two digits as a decorative label', () => {
    const { getByText } = render(<Avatar phone="70000000042" />);

    expect(getByText('42').getAttribute('aria-hidden')).toBe('true');
  });
});
