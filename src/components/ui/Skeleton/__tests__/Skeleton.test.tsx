import { describe, expect, it } from 'vitest';

import { render } from '@/test/utils';

import { Skeleton } from '..';

describe('Skeleton', () => {
  it('hides the placeholder from screen readers', () => {
    const { getByTestId } = render(<Skeleton data-testid="placeholder" />);
    expect(getByTestId('placeholder').getAttribute('aria-hidden')).toBe('true');
  });
});
