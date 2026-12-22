'use client';

import React, { useState } from 'react';

import type { CatalogCard } from '@bindercraft/catalog';

import { CatalogSearch } from '../../catalog/components/CatalogSearch';
import { CardImageUploader } from '../../catalog/components/CardImageUploader';
import { useCardImageOverrides } from '../../catalog/hooks/useCardImageOverrides';
import { useBinderPlacements } from '../hooks/useBinderPlacements';
import { BinderTemplatePicker } from './BinderTemplatePicker';
import { FaceButton, FaceSwitcher, HistoryButton, HistoryControls, PocketButton, PocketGrid, PocketImage, RemoveButton, SaveStatus, SelectedCard, Workspace, WorkspaceHeading } from './BinderWorkspace.styles';

export function BinderWorkspace() {
  const [templateKey, setTemplateKey] = useState('standard-9');
  const [leafCount, setLeafCount] = useState(1);
  const [selectedCard, setSelectedCard] = useState<CatalogCard | null>(null);
  const [selectedPlacementId, setSelectedPlacementId] = useState<string | null>(null);
  const { images, saveImage } = useCardImageOverrides();
  const { activeFace, binder, canRedo, canUndo, moveCard, placeSelectedCard, placementByPocket, redo, removeCard, setActiveFaceIndex, storageStatus, undo } = useBinderPlacements(templateKey, leafCount);

  const handleCreateBinder = (nextTemplateKey: string, nextLeafCount: number) => {
    setTemplateKey(nextTemplateKey);
    setLeafCount(nextLeafCount);
    setSelectedCard(null);
    setSelectedPlacementId(null);
  };

  const handlePocketClick = (pocketNumber: number) => {
    const targetPlacement = placementByPocket.get(pocketNumber);

    if (selectedPlacementId) {
      moveCard(selectedPlacementId, activeFace.id, pocketNumber);
      setSelectedPlacementId(null);
      return;
    }

    if (targetPlacement) {
      setSelectedPlacementId(targetPlacement.id);
      return;
    }

    if (selectedCard) placeSelectedCard(selectedCard, activeFace.id, pocketNumber);
  };

  const handleCardSelected = (card: CatalogCard) => {
    setSelectedCard({ ...card, imageUrl: images[card.id] ?? card.imageUrl });
    setSelectedPlacementId(null);
  };

  const handleImageReady = (imageDataUrl: string) => {
    if (!selectedCard) return;
    saveImage(selectedCard.id, imageDataUrl);
    setSelectedCard((current) => current ? { ...current, imageUrl: imageDataUrl } : current);
  };

  const handleRemove = () => {
    if (!selectedPlacementId) return;
    removeCard(selectedPlacementId);
    setSelectedPlacementId(null);
  };

  return (
    <Workspace aria-labelledby="workspace-title">
      <WorkspaceHeading>
        <h2 id="workspace-title">Binder workspace</h2>
        <SelectedCard>
          {selectedPlacementId ? 'Colocación seleccionada: elige otro bolsillo para moverla o elimínala' : selectedCard ? `Carta seleccionada: ${selectedCard.name}` : 'Selecciona una carta para colocarla'}
          {' '}<SaveStatus>{storageStatus === 'error' ? 'No se pudo guardar' : storageStatus === 'saved' ? 'Guardado local' : 'Preparando guardado…'}</SaveStatus>
        </SelectedCard>
      </WorkspaceHeading>
      <BinderTemplatePicker leafCount={leafCount} onCreate={handleCreateBinder} templateKey={templateKey} />
      <FaceSwitcher aria-label="Seleccionar cara del binder">
        {binder.faces.slice(0, 2).map((face, index) => (
          <FaceButton aria-pressed={face.id === activeFace.id} $active={face.id === activeFace.id} key={face.id} onClick={() => setActiveFaceIndex(index)} type="button">
            Cara {face.side === 'front' ? 'frontal' : 'trasera'}
          </FaceButton>
        ))}
      </FaceSwitcher>
      <HistoryControls aria-label="Historial de edición">
        <HistoryButton disabled={!canUndo} onClick={undo} type="button">Deshacer</HistoryButton>
        <HistoryButton disabled={!canRedo} onClick={redo} type="button">Rehacer</HistoryButton>
      </HistoryControls>
      <CatalogSearch onSelectCard={handleCardSelected} />
      {selectedCard ? <CardImageUploader cardName={selectedCard.name} onImageReady={handleImageReady} /> : null}
      {selectedPlacementId ? <RemoveButton onClick={handleRemove} type="button">Eliminar colocación</RemoveButton> : null}
      <PocketGrid $columns={binder.template.columns} aria-label={`Bolsillos de la cara ${activeFace.side}`}>
        {Array.from({ length: binder.template.columns * binder.template.rows }, (_, index) => {
          const pocketNumber = index + 1;
          const placement = placementByPocket.get(pocketNumber);
          const isOccupied = Boolean(placement);
          const cardImage = placement && selectedCard && selectedCard.id === placement.cardId ? selectedCard.imageUrl : undefined;

          return (
            <PocketButton
              $occupied={isOccupied}
              $selected={placement?.id === selectedPlacementId}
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
