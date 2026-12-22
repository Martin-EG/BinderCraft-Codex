import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { CatalogSearch } from './CatalogSearch';

const search = vi.fn();

vi.mock('../hooks/useCatalogSearch', () => ({
  useCatalogSearch: () => ({
    cards: [{ id: 'tcgdex:base1-4', name: 'Charizard', setId: 'base1', setName: 'Base Set', collectorNumber: '4' }],
    error: null,
    hasSearched: true,
    isLoading: false,
    search,
  }),
}));

describe('CatalogSearch', () => {
  it('submits a card query and renders a result', () => {
    render(<CatalogSearch />);

    fireEvent.change(screen.getByLabelText('Nombre de la carta'), { target: { value: 'Charizard' } });
    fireEvent.submit(screen.getByRole('button', { name: 'Buscar' }).closest('form')!);

    expect(search).toHaveBeenCalledWith('Charizard');
    expect(screen.getByText('Charizard')).toBeInTheDocument();
    expect(screen.getByText('Base Set (base1) · 4')).toBeInTheDocument();
  });

  it('emits the selected card', () => {
    const onSelectCard = vi.fn();
    render(<CatalogSearch onSelectCard={onSelectCard} />);

    fireEvent.click(screen.getByRole('button', { name: /Charizard/ }));

    expect(onSelectCard).toHaveBeenCalledWith(expect.objectContaining({ name: 'Charizard' }));
  });
});
