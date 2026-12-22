export type BinderSide = 'back' | 'front';

export interface BinderTemplate {
  columns: number;
  rows: number;
}

export interface PocketPosition {
  column: number;
  row: number;
}

export interface PageFaceId {
  leafIndex: number;
  side: BinderSide;
}

export function pocketCount(template: BinderTemplate): number {
  return template.columns * template.rows;
}

export function pocketNumber(template: BinderTemplate, position: PocketPosition): number {
  validatePosition(template, position);
  return position.row * template.columns + position.column + 1;
}

export function pocketPosition(template: BinderTemplate, number: number): PocketPosition {
  if (!Number.isInteger(number) || number < 1 || number > pocketCount(template)) {
    throw new RangeError('Pocket number is outside the template.');
  }

  const zeroBasedIndex = number - 1;
  return {
    column: zeroBasedIndex % template.columns,
    row: Math.floor(zeroBasedIndex / template.columns),
  };
}

export function millimetersToPixels(millimeters: number, pixelsPerInch: number): number {
  if (millimeters < 0 || pixelsPerInch <= 0) {
    throw new RangeError('Millimeters must be non-negative and PPI must be positive.');
  }

  return Math.round((millimeters * pixelsPerInch) / 25.4);
}

function validatePosition(template: BinderTemplate, position: PocketPosition): void {
  const validColumn = Number.isInteger(position.column) && position.column >= 0 && position.column < template.columns;
  const validRow = Number.isInteger(position.row) && position.row >= 0 && position.row < template.rows;

  if (!validColumn || !validRow) {
    throw new RangeError('Pocket position is outside the template.');
  }
}
