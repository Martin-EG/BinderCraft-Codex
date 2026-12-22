import { TcgDexCatalogProvider } from '@bindercraft/catalog';

const provider = new TcgDexCatalogProvider();

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const query = {
    collectorNumber: url.searchParams.get('collectorNumber') ?? undefined,
    language: url.searchParams.get('language') ?? undefined,
    name: url.searchParams.get('name') ?? undefined,
    page: parsePositiveInteger(url.searchParams.get('page'), 1),
    pageSize: parsePositiveInteger(url.searchParams.get('pageSize'), 12),
    setId: url.searchParams.get('setId') ?? undefined,
  };

  if (!query.name && !query.setId && !query.collectorNumber) {
    return Response.json({ message: 'At least one card search filter is required.' }, { status: 400 });
  }

  try {
    return Response.json(await provider.search(query));
  } catch {
    return Response.json({ message: 'Catalog provider is unavailable.' }, { status: 502 });
  }
}

function parsePositiveInteger(value: string | null, fallback: number): number {
  const parsedValue = Number(value);
  return Number.isInteger(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
}
