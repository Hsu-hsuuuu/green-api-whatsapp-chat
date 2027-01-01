import { fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { render } from '@/test/utils';

import { Button } from '../Button';

describe('Button', () => {
  it('handles clicks without submitting by default', () => {
    const onClick = vi.fn();
    const { getByText } = render(<Button onClick={onClick}>Открыть</Button>);
    expect(getByText('Открыть')).toHaveProperty('type', 'button');
    fireEvent.click(getByText('Открыть'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('blocks clicks while loading', () => {
    const onClick = vi.fn();
    const { getByText } = render(
      <Button isLoading loadingText="Загрузка" onClick={onClick}>
        Открыть
      </Button>,
    );
    fireEvent.click(getByText('Загрузка'));
    expect(onClick).not.toHaveBeenCalled();
  });
});
