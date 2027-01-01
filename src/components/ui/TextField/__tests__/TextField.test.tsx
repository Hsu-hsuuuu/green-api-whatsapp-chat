import { fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { render } from '@/test/utils';

import { TextField } from '../TextField';

describe('TextField', () => {
  it('forwards changes from the labeled input', () => {
    const onChange = vi.fn();
    const { getByLabelText } = render(<TextField label="Имя" onChange={onChange} />);
    fireEvent.change(getByLabelText('Имя'), { target: { value: 'Анна' } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('links the validation error to the input', () => {
    const { getByLabelText, getByRole } = render(<TextField label="Имя" error="Введите имя" />);
    expect(getByLabelText('Имя').getAttribute('aria-invalid')).toBe('true');
    expect(getByLabelText('Имя').getAttribute('aria-describedby')).toBe(getByRole('alert').id);
  });
});
