'use client';

import { useState } from 'react';

import type { CatalogCard } from '@bindercraft/catalog';

import { CatalogSearch } from '../../catalog/components/CatalogSearch';
import { useBinderPlacements } from '../hooks/useBinderPlacements';
import { PocketButton, PocketGrid, PocketImage, SelectedCard, Workspace, WorkspaceHeading } from './BinderWorkspace.styles';

export function BinderWorkspace() {
  const [selectedCard, setSelectedCard] = useState<CatalogCard | null>(null);
  const { activeFace, placeSelectedCard, placementByPocket } = useBinderPlacements();

  const handlePocketClick = (pocketNumber: number) => {
    if (!selectedCard || placementByPocket.has(pocketNumber)) return;
    placeSelectedCard(selectedCard, activeFace.id, pocketNumber);
  };

  return (
    <Workspace aria-labelledby="workspace-title">
      <WorkspaceHeading>
        <h2 id="workspace-title">Binder workspace</h2>
        <SelectedCard>{selectedCard ? `Seleccionada: ${selectedCard.name}` : 'Selecciona una carta para colocarla'}</SelectedCard>
      </WorkspaceHeading>
      <CatalogSearch onSelectCard={setSelectedCard} />
      <PocketGrid aria-label="Bolsillos de la cara frontal">
        {Array.from({ length: 9 }, (_, index) => {
          const pocketNumber = index + 1;
          const placement = placementByPocket.get(pocketNumber);
          const isOccupied = Boolean(placement);
          const cardImage = placement && selectedCard && selectedCard.id === placement.cardId ? selectedCard.imageUrl : undefined;

          return (
            <PocketButton
              $occupied={isOccupied}
              aria-label={`Bolsillo ${pocketNumber}${isOccupied ? ', ocupado' : ''}`}
              disabled={!selectedCard || isOccupied}
              key={pocketNumber}
              onClick={() => handlePocketClick(pocketNumber)}
              type="button"
            >
              {cardImage ? <PocketImage alt="" src={cardImage} /> : placement ? 'Ocupado' : pocketNumber}
            </PocketButton>
          );
        })}
      </PocketGrid>
    </Workspace>
  );
}
