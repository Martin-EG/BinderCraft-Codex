import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { BinderWorkspace } from './BinderWorkspace';

vi.mock('../../catalog/components/CatalogSearch', () => ({
  CatalogSearch: ({ onSelectCard }: { onSelectCard: (card: { id: string; name: string }) => void }) => (
    <button onClick={() => onSelectCard({ id: 'tcgdex:base1-4', name: 'Charizard' })} type="button">Select Charizard</button>
  ),
}));

describe('BinderWorkspace', () => {
  it('places a selected card in a pocket', () => {
    render(<BinderWorkspace />);

    fireEvent.click(screen.getByRole('button', { name: 'Select Charizard' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bolsillo 1' }));

    expect(screen.getByRole('button', { name: 'Bolsillo 1, ocupado' })).toBeInTheDocument();
  });

  it('switches between front and back faces', () => {
    render(<BinderWorkspace />);

    fireEvent.click(screen.getByRole('button', { name: 'Cara trasera' }));

    expect(screen.getByRole('button', { name: 'Cara trasera' })).toHaveAttribute('aria-pressed', 'true');
  });
});
