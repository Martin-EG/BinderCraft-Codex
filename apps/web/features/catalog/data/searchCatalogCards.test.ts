import { describe, expect, it, vi } from 'vitest';

import { searchCatalogCards } from './searchCatalogCards';

describe('searchCatalogCards', () => {
  it('requests the BinderCraft catalog route with the supplied filters', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ cards: [], page: 1, pageSize: 12 }))));

    await searchCatalogCards({ name: 'Charizard', pageSize: 12 });

    expect(fetch).toHaveBeenCalledWith('/api/catalog/cards?name=Charizard&pageSize=12');
  });

  it('throws when the catalog route fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 502 })));

    await expect(searchCatalogCards({ name: 'Charizard' })).rejects.toThrow('status 502');
  });
});
