'use client';

import { useEffect, useMemo, useState } from 'react';

import type { CatalogCard } from '@bindercraft/catalog';
import { createBinder, movePlacement, placeCard } from '@bindercraft/domain';
import type { PocketPlacement } from '@bindercraft/domain';

const binder = createBinder('demo-binder', 'My Binder', 'standard-9');
const storageKey = `bindercraft:${binder.id}:placements`;

export function useBinderPlacements() {
  const [activeFaceIndex, setActiveFaceIndex] = useState(0);
  const [placements, setPlacements] = useState<PocketPlacement[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageStatus, setStorageStatus] = useState<'idle' | 'saved' | 'error'>('idle');

  useEffect(() => {
    try {
      const storedPlacements = window.localStorage.getItem(storageKey);
      if (storedPlacements) setPlacements(JSON.parse(storedPlacements) as PocketPlacement[]);
    } catch {
      setStorageStatus('error');
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(placements));
      setStorageStatus('saved');
    } catch {
      setStorageStatus('error');
    }
  }, [isHydrated, placements]);

  const placeSelectedCard = (card: CatalogCard, faceId: string, pocketNumber: number) => {
    const placement: PocketPlacement = {
      id: `${card.id}-${faceId}-${pocketNumber}`,
      faceId,
      pocketNumber,
      cardId: card.id,
    };

    try {
      setPlacements((current) => placeCard(binder, current, placement));
      return true;
    } catch {
      return false;
    }
  };

  const moveCard = (placementId: string, faceId: string, pocketNumber: number) => {
    try {
      setPlacements((current) => movePlacement(binder, current, placementId, faceId, pocketNumber));
      return true;
    } catch {
      return false;
    }
  };

  const removeCard = (placementId: string) => {
    setPlacements((current) => current.filter((placement) => placement.id !== placementId));
  };

  const activeFace = binder.faces[activeFaceIndex]!;
  const placementByPocket = useMemo(
    () => new Map(placements.filter((placement) => placement.faceId === activeFace.id).map((placement) => [placement.pocketNumber, placement])),
    [activeFace.id, placements],
  );

  return { activeFace, binder, moveCard, placeSelectedCard, placementByPocket, removeCard, setActiveFaceIndex, storageStatus };
}
