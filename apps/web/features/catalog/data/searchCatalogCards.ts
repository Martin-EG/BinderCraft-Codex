import type { CatalogSearchQuery, CatalogSearchResult } from '@bindercraft/catalog';

export async function searchCatalogCards(query: CatalogSearchQuery): Promise<CatalogSearchResult> {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) params.set(key, String(value));
  });

  const response = await fetch(`/api/catalog/cards?${params.toString()}`);
  if (!response.ok) throw new Error(`Catalog request failed with status ${response.status}.`);

  return (await response.json()) as CatalogSearchResult;
}
