export interface CatalogCard {
  id: string;
  provider: string;
  providerCardId: string;
  name: string;
  setId?: string;
  setName?: string;
  collectorNumber?: string;
  imageUrl?: string;
}

export interface CatalogSearchQuery {
  name?: string;
  setId?: string;
  collectorNumber?: string;
  language?: string;
  page?: number;
  pageSize?: number;
}

export interface CatalogSearchResult {
  cards: CatalogCard[];
  page: number;
  pageSize: number;
}

export interface CatalogProvider {
  search(query: CatalogSearchQuery): Promise<CatalogSearchResult>;
}

interface TcgDexCardBrief {
  id: string;
  localId: string;
  name: string;
  image?: string;
}

interface TcgDexCardDetail extends TcgDexCardBrief {
  set?: {
    id: string;
    name: string;
  };
}

interface TcgDexCatalogOptions {
  fetcher?: typeof fetch;
  baseUrl?: string;
  language?: string;
}

export class TcgDexCatalogProvider implements CatalogProvider {
  private readonly fetcher: typeof fetch;
  private readonly baseUrl: string;
  private readonly language: string;

  constructor(options: TcgDexCatalogOptions = {}) {
    this.fetcher = options.fetcher ?? fetch;
    this.baseUrl = options.baseUrl ?? 'https://api.tcgdex.net/v2';
    this.language = options.language ?? 'en';
  }

  async search(query: CatalogSearchQuery): Promise<CatalogSearchResult> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const params = new URLSearchParams();

    if (query.name) params.set('name', query.name);
    if (query.collectorNumber) params.set('localId', query.collectorNumber);
    params.set('pagination:page', String(page));
    params.set('pagination:itemsPerPage', String(pageSize));

    const language = query.language ?? this.language;
    const response = await this.fetcher(`${this.baseUrl}/${language}/cards?${params.toString()}`);
    if (!response.ok) throw new Error(`TCGdex request failed with status ${response.status}.`);

    const cards = (await response.json()) as TcgDexCardBrief[];
    const normalizedCards = await Promise.all(cards.map((card) => this.normalizeCard(card, language)));
    const filteredCards = normalizedCards.filter((card) => !query.setId || card.setId === query.setId);

    return { cards: filteredCards, page, pageSize };
  }

  private async normalizeCard(card: TcgDexCardBrief, language: string): Promise<CatalogCard> {
    try {
      const response = await this.fetcher(`${this.baseUrl}/${language}/cards/${card.id}`);
      if (response.ok) {
        const detail = await response.json();
        if (detail && !Array.isArray(detail)) {
          return normalizeTcgDexCard({ ...card, ...(detail as TcgDexCardDetail), image: detail.image ?? card.image });
        }
      }
    } catch {
      return normalizeTcgDexCard(card);
    }

    return normalizeTcgDexCard(card);
  }
}

function normalizeTcgDexCard(card: TcgDexCardBrief | TcgDexCardDetail): CatalogCard {
  const separatorIndex = card.id.indexOf('-');
  const setId = separatorIndex > 0 ? card.id.slice(0, separatorIndex) : undefined;

  return {
    id: `tcgdex:${card.id}`,
    provider: 'tcgdex',
    providerCardId: card.id,
    name: card.name,
    setId,
    setName: 'set' in card ? card.set?.name : undefined,
    collectorNumber: card.localId,
    imageUrl: card.image ? `${card.image}/high.webp` : undefined,
  };
}
