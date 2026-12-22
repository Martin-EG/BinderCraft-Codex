export interface CatalogCard {
  id: string;
  provider: string;
  providerCardId: string;
  name: string;
  setId?: string;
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
    const normalizedCards = cards.map(normalizeTcgDexCard).filter((card) => !query.setId || card.setId === query.setId);

    return { cards: normalizedCards, page, pageSize };
  }
}

function normalizeTcgDexCard(card: TcgDexCardBrief): CatalogCard {
  const separatorIndex = card.id.indexOf('-');
  const setId = separatorIndex > 0 ? card.id.slice(0, separatorIndex) : undefined;

  return {
    id: `tcgdex:${card.id}`,
    provider: 'tcgdex',
    providerCardId: card.id,
    name: card.name,
    setId,
    collectorNumber: card.localId,
    imageUrl: card.image ? `${card.image}/high.webp` : undefined,
  };
}
