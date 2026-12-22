import { describe, expect, it, vi } from 'vitest';

import { TcgDexCatalogProvider } from './index';

describe('TCGdex catalog provider', () => {
  it('maps brief cards to the normalized catalog contract', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify([
        { id: 'base1-4', localId: '4', name: 'Charizard', image: 'https://assets.tcgdex.net/en/base1/4' },
      ]), { status: 200 }),
    );
    const provider = new TcgDexCatalogProvider({ fetcher });

    const result = await provider.search({ name: 'charizard', language: 'en' });

    expect(result.cards[0]).toEqual({
      id: 'tcgdex:base1-4',
      provider: 'tcgdex',
      providerCardId: 'base1-4',
      name: 'Charizard',
      setId: 'base1',
      collectorNumber: '4',
      imageUrl: 'https://assets.tcgdex.net/en/base1/4/high.webp',
    });
    expect(fetcher).toHaveBeenCalledWith(expect.stringContaining('/v2/en/cards?name=charizard'));
  });

  it('filters normalized results by set and surfaces provider errors', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify([
        { id: 'base1-4', localId: '4', name: 'Charizard' },
        { id: 'base2-6', localId: '6', name: 'Charizard' },
      ]), { status: 200 }),
    );
    const provider = new TcgDexCatalogProvider({ fetcher });

    await expect(provider.search({ setId: 'base2' })).resolves.toMatchObject({
      cards: [{ providerCardId: 'base2-6' }],
    });

    const failingProvider = new TcgDexCatalogProvider({
      fetcher: vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 })),
    });
    await expect(failingProvider.search({})).rejects.toThrow('status 503');
  });
});
