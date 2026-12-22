import { beforeEach, describe, expect, it, vi } from 'vitest';

import { GET } from './route';

const search = vi.hoisted(() => vi.fn());

vi.mock('@bindercraft/catalog', () => ({
  TcgDexCatalogProvider: class {
    search = search;
  },
}));

describe('GET /api/catalog/cards', () => {
  beforeEach(() => search.mockReset());

  it('returns normalized provider results', async () => {
    search.mockResolvedValue({ cards: [{ id: 'tcgdex:base1-4', name: 'Charizard' }], page: 1, pageSize: 12 });

    const response = await GET(new Request('http://localhost/api/catalog/cards?name=charizard'));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({ cards: [{ name: 'Charizard' }] });
  });

  it('rejects empty filters before calling the provider', async () => {
    const response = await GET(new Request('http://localhost/api/catalog/cards'));

    expect(response.status).toBe(400);
    expect(search).not.toHaveBeenCalled();
  });
});
