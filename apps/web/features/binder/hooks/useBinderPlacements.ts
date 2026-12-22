'use client';

import { useEffect, useMemo, useState } from 'react';

import type { CatalogCard } from '@bindercraft/catalog';
import { createBinder, movePlacement, placeCard } from '@bindercraft/domain';
import type { PocketPlacement } from '@bindercraft/domain';

export function useBinderPlacements(templateKey = 'standard-9', leafCount = 1) {
  const [activeFaceIndex, setActiveFaceIndex] = useState(0);
  const binder = useMemo(() => createBinder('demo-binder', 'My Binder', templateKey, leafCount), [leafCount, templateKey]);
  const storageKey = `bindercraft:${binder.id}:${binder.template.key}:${leafCount}:placements`;
  const [placements, setPlacements] = useState<PocketPlacement[]>([]);
  const [past, setPast] = useState<PocketPlacement[][]>([]);
  const [future, setFuture] = useState<PocketPlacement[][]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageStatus, setStorageStatus] = useState<'idle' | 'saved' | 'error'>('idle');

  useEffect(() => {
    setPlacements([]);
    setPast([]);
    setFuture([]);
    setIsHydrated(false);

    try {
      const storedPlacements = window.localStorage.getItem(storageKey);
      if (storedPlacements) setPlacements(JSON.parse(storedPlacements) as PocketPlacement[]);
    } catch {
      setStorageStatus('error');
    } finally {
      setIsHydrated(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(placements));
      setStorageStatus('saved');
    } catch {
      setStorageStatus('error');
    }
  }, [isHydrated, placements, storageKey]);

  const updatePlacements = (update: (current: PocketPlacement[]) => PocketPlacement[]) => {
    setPlacements((current) => {
      const next = update(current);
      if (JSON.stringify(next) === JSON.stringify(current)) return current;
      setPast((history) => [...history, current]);
      setFuture([]);
      return next;
    });
  };

  const placeSelectedCard = (card: CatalogCard, faceId: string, pocketNumber: number) => {
    const placement: PocketPlacement = {
      id: `${card.id}-${faceId}-${pocketNumber}`,
      faceId,
      pocketNumber,
      cardId: card.id,
    };

    try {
      updatePlacements((current) => placeCard(binder, current, placement));
      return true;
    } catch {
      return false;
    }
  };

  const moveCard = (placementId: string, faceId: string, pocketNumber: number) => {
    try {
      updatePlacements((current) => movePlacement(binder, current, placementId, faceId, pocketNumber));
      return true;
    } catch {
      return false;
    }
  };

  const removeCard = (placementId: string) => {
    updatePlacements((current) => current.filter((placement) => placement.id !== placementId));
  };

  const undo = () => {
    const previous = past.at(-1);
    if (!previous) return;
    setPast((history) => history.slice(0, -1));
    setFuture((history) => [placements, ...history]);
    setPlacements(previous);
  };

  const redo = () => {
    const next = future[0];
    if (!next) return;
    setFuture((history) => history.slice(1));
    setPast((history) => [...history, placements]);
    setPlacements(next);
  };

  const activeFace = binder.faces[activeFaceIndex] ?? binder.faces[0]!;
  const placementByPocket = useMemo(
    () => new Map(placements.filter((placement) => placement.faceId === activeFace.id).map((placement) => [placement.pocketNumber, placement])),
    [activeFace.id, placements],
  );

  return { activeFace, binder, canRedo: future.length > 0, canUndo: past.length > 0, moveCard, placeSelectedCard, placementByPocket, redo, removeCard, setActiveFaceIndex, storageStatus, undo };
}
