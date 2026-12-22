'use client';

import { useCallback, useState } from 'react';

import { TcgDexCatalogProvider } from '@bindercraft/catalog';
import type { CatalogCard } from '@bindercraft/catalog';

const provider = new TcgDexCatalogProvider();

interface CatalogSearchState {
  cards: CatalogCard[];
  error: string | null;
  isLoading: boolean;
  hasSearched: boolean;
}

export function useCatalogSearch() {
  const [state, setState] = useState<CatalogSearchState>({
    cards: [],
    error: null,
    isLoading: false,
    hasSearched: false,
  });

  const search = useCallback(async (name: string) => {
    const normalizedName = name.trim();
    if (!normalizedName) return;

    setState((current) => ({ ...current, error: null, isLoading: true, hasSearched: true }));

    try {
      const result = await provider.search({ name: normalizedName, pageSize: 12 });
      setState({ cards: result.cards, error: null, isLoading: false, hasSearched: true });
    } catch {
      setState({ cards: [], error: 'No se pudo consultar el catálogo. Inténtalo de nuevo.', isLoading: false, hasSearched: true });
    }
  }, []);

  return { ...state, search };
}
