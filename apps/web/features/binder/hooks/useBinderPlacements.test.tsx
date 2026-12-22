import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { useBinderPlacements } from './useBinderPlacements';

const card = { id: 'tcgdex:base1-4', name: 'Charizard', provider: 'tcgdex', providerCardId: 'base1-4' };

describe('useBinderPlacements', () => {
  beforeEach(() => window.localStorage.clear());

  it('places, undoes and redoes a card placement', () => {
    const { result } = renderHook(() => useBinderPlacements());

    act(() => result.current.placeSelectedCard(card, result.current.activeFace.id, 1));
    expect(result.current.placementByPocket.has(1)).toBe(true);

    act(() => result.current.undo());
    expect(result.current.placementByPocket.has(1)).toBe(false);

    act(() => result.current.redo());
    expect(result.current.placementByPocket.has(1)).toBe(true);
  });

  it('keeps front and back placements separate', () => {
    const { result } = renderHook(() => useBinderPlacements());
    const frontFace = result.current.activeFace.id;

    act(() => result.current.placeSelectedCard(card, frontFace, 1));
    act(() => result.current.setActiveFaceIndex(1));

    expect(result.current.placementByPocket.has(1)).toBe(false);
  });
});
