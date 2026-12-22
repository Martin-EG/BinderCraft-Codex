import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useBinderPlacements } from './useBinderPlacements';

describe('useBinderPlacements templates', () => {
  it('creates the requested pocket capacity', () => {
    const { result } = renderHook(() => useBinderPlacements('compact-4', 2));

    expect(result.current.binder.template.key).toBe('compact-4');
    expect(result.current.binder.faces).toHaveLength(4);
    expect(result.current.binder.template.columns * result.current.binder.template.rows).toBe(4);
  });
});
