import type { BinderSide, BinderTemplate } from '@bindercraft/geometry';

export interface BinderTemplateVersion extends BinderTemplate {
  key: string;
  version: number;
  name: string;
  maxLeafCount: number;
}

export interface PageFace {
  id: string;
  leafIndex: number;
  side: BinderSide;
}

export interface Binder {
  id: string;
  name: string;
  template: BinderTemplateVersion;
  faces: PageFace[];
}

export interface PocketPlacement {
  id: string;
  faceId: string;
  pocketNumber: number;
  cardId: string;
}

export const binderTemplates: readonly BinderTemplateVersion[] = [
  { key: 'standard-9', version: 1, name: 'Standard 9-pocket', columns: 3, rows: 3, maxLeafCount: 20 },
  { key: 'compact-4', version: 1, name: 'Compact 4-pocket', columns: 2, rows: 2, maxLeafCount: 20 },
  { key: 'compact-6', version: 1, name: 'Compact 6-pocket', columns: 3, rows: 2, maxLeafCount: 20 },
];

export function getTemplate(key: string): BinderTemplateVersion {
  const template = binderTemplates.find((candidate) => candidate.key === key);

  if (!template) {
    throw new Error(`Unknown binder template: ${key}`);
  }

  return template;
}

export function createBinder(id: string, name: string, templateKey: string, leafCount = 1): Binder {
  const template = getTemplate(templateKey);

  if (!Number.isInteger(leafCount) || leafCount < 1 || leafCount > template.maxLeafCount) {
    throw new RangeError('Leaf count is outside the template capacity.');
  }

  const faces = Array.from({ length: leafCount * 2 }, (_, index) => {
    const leafIndex = Math.floor(index / 2);
    const side: BinderSide = index % 2 === 0 ? 'front' : 'back';

    return { id: `${id}-leaf-${leafIndex + 1}-${side}`, leafIndex, side };
  });

  return { id, name, template, faces };
}

export function placeCard(
  binder: Binder,
  placements: readonly PocketPlacement[],
  placement: PocketPlacement,
): PocketPlacement[] {
  validatePlacement(binder, placements, placement);
  return [...placements, placement];
}

export function movePlacement(
  binder: Binder,
  placements: readonly PocketPlacement[],
  placementId: string,
  targetFaceId: string,
  targetPocketNumber: number,
): PocketPlacement[] {
  const movingPlacement = placements.find((candidate) => candidate.id === placementId);

  if (!movingPlacement) {
    throw new Error(`Unknown placement: ${placementId}`);
  }

  const targetPlacement = placements.find(
    (candidate) => candidate.faceId === targetFaceId && candidate.pocketNumber === targetPocketNumber,
  );

  if (targetPlacement && targetPlacement.id !== placementId) {
    return placements.map((candidate) => {
      if (candidate.id === placementId) {
        return { ...candidate, faceId: targetFaceId, pocketNumber: targetPocketNumber };
      }

      if (candidate.id === targetPlacement.id) {
        return { ...candidate, faceId: movingPlacement.faceId, pocketNumber: movingPlacement.pocketNumber };
      }

      return candidate;
    });
  }

  validatePlacement(binder, placements.filter((candidate) => candidate.id !== placementId), {
    ...movingPlacement,
    faceId: targetFaceId,
    pocketNumber: targetPocketNumber,
  });

  return placements.map((candidate) =>
    candidate.id === placementId
      ? { ...candidate, faceId: targetFaceId, pocketNumber: targetPocketNumber }
      : candidate,
  );
}

function validatePlacement(
  binder: Binder,
  placements: readonly PocketPlacement[],
  placement: PocketPlacement,
): void {
  const faceExists = binder.faces.some((face) => face.id === placement.faceId);
  const pocketIsValid = placement.pocketNumber >= 1 && placement.pocketNumber <= binder.template.columns * binder.template.rows;
  const pocketIsFree = placements.every(
    (candidate) => candidate.faceId !== placement.faceId || candidate.pocketNumber !== placement.pocketNumber,
  );

  if (!faceExists || !pocketIsValid || !pocketIsFree) {
    throw new Error('Placement target is invalid or occupied.');
  }
}
