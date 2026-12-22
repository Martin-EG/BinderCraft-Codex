import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { useCardImageOverrides } from './useCardImageOverrides';

describe('useCardImageOverrides', () => {
  beforeEach(() => window.localStorage.clear());

  it('persists and returns an uploaded image by card id', () => {
    const { result } = renderHook(() => useCardImageOverrides());

    act(() => result.current.saveImage('tcgdex:2024sv-2', 'data:image/png;base64,abc'));

    expect(result.current.images['tcgdex:2024sv-2']).toBe('data:image/png;base64,abc');
    expect(window.localStorage.getItem('bindercraft:card-image-overrides')).toContain('2024sv-2');
  });
});
