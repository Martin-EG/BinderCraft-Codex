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

  it('renders the selected template capacity', () => {
    render(<BinderWorkspace />);

    fireEvent.change(screen.getByLabelText('Template'), { target: { value: 'compact-4' } });
    fireEvent.click(screen.getByRole('button', { name: 'Crear binder' }));

    expect(screen.getByRole('button', { name: 'Bolsillo 4' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Bolsillo 5' })).not.toBeInTheDocument();
  });
});
