import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useCatalogSearch } from './useCatalogSearch';

const search = vi.hoisted(() => vi.fn());

vi.mock('@bindercraft/catalog', () => ({
  TcgDexCatalogProvider: class {
    search(...args: unknown[]) {
      return search(...args);
    }
  },
}));

describe('useCatalogSearch', () => {
  beforeEach(() => search.mockReset());

  it('returns normalized search results', async () => {
    search.mockResolvedValue({ cards: [{ id: 'tcgdex:base1-4', name: 'Charizard' }], page: 1, pageSize: 12 });
    const { result } = renderHook(() => useCatalogSearch());

    await act(async () => {
      await result.current.search('Charizard');
    });

    expect(result.current.cards).toEqual([{ id: 'tcgdex:base1-4', name: 'Charizard' }]);
    expect(result.current.error).toBeNull();
  });

  it('ignores blank queries', async () => {
    const { result } = renderHook(() => useCatalogSearch());

    await act(async () => {
      await result.current.search('   ');
    });

    expect(search).not.toHaveBeenCalled();
    expect(result.current.hasSearched).toBe(false);
  });
});
