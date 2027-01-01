import { describe, expect, it } from 'vitest';

import { normalizePhone } from '../utils';

describe('normalizePhone', () => {
  it('removes formatting and preserves the country code', () => {
    expect(normalizePhone('+44 (20) 0000-0000')).toBe('442000000000');
  });

  it('keeps invalid characters for validation', () => {
    expect(normalizePhone('+7 abc')).toBe('7abc');
  });
});
