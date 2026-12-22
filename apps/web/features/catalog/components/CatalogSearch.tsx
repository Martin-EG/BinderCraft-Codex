'use client';

import React, { FormEvent, useState } from 'react';

import type { CatalogCard } from '@bindercraft/catalog';

import { useCatalogSearch } from '../hooks/useCatalogSearch';
import {
  CardDetails,
  CardImage,
  CardMeta,
  CardName,
  CardPlaceholder,
  ResultCard,
  Results,
  SearchButton,
  SearchForm,
  SearchInput,
  SearchSection,
  SelectCardButton,
  StatusMessage,
} from './CatalogSearch.styles';

interface CatalogSearchProps {
  onSelectCard?: (card: CatalogCard) => void;
}

export function CatalogSearch({ onSelectCard }: CatalogSearchProps) {
  const [query, setQuery] = useState('');
  const { cards, error, hasSearched, isLoading, search } = useCatalogSearch();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void search(query);
  };

  const statusMessage = error
    ? error
    : isLoading
      ? 'Buscando cartas…'
      : hasSearched && cards.length === 0
        ? 'No encontramos cartas con ese nombre.'
        : null;

  return (
    <SearchSection aria-labelledby="catalog-title">
      <h2 id="catalog-title">Buscar una carta</h2>
      <SearchForm onSubmit={handleSubmit}>
        <SearchInput
          aria-label="Nombre de la carta"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ej. Charizard"
          value={query}
        />
        <SearchButton disabled={isLoading || !query.trim()} type="submit">
          Buscar
        </SearchButton>
      </SearchForm>
      {statusMessage ? <StatusMessage role={error ? 'alert' : 'status'}>{statusMessage}</StatusMessage> : null}
      {cards.length > 0 ? (
        <Results aria-label="Resultados de cartas">
          {cards.map((card) => (
            <ResultCard key={card.id}>
              <SelectCardButton onClick={() => onSelectCard?.(card)} type="button">
                {card.imageUrl ? <CardImage alt="" src={card.imageUrl} /> : <CardPlaceholder aria-label="Imagen no disponible">Sin imagen</CardPlaceholder>}
                <CardDetails>
                  <CardName>{card.name}</CardName>
                  <CardMeta>{card.setName ?? 'Set desconocido'}{card.setId ? ` (${card.setId})` : ''} · {card.collectorNumber ?? 'Sin número'}</CardMeta>
                </CardDetails>
              </SelectCardButton>
            </ResultCard>
          ))}
        </Results>
      ) : null}
    </SearchSection>
  );
}
