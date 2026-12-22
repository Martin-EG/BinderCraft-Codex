import { describe, expect, it } from 'vitest';

import { millimetersToPixels, pocketCount, pocketNumber, pocketPosition } from './index';

const standardNine = { columns: 3, rows: 3 };

describe('binder geometry', () => {
  it('numbers pockets left to right and top to bottom', () => {
    expect(pocketCount(standardNine)).toBe(9);
    expect(pocketNumber(standardNine, { column: 0, row: 0 })).toBe(1);
    expect(pocketNumber(standardNine, { column: 2, row: 1 })).toBe(6);
  });

  it('converts a valid pocket number back to its position', () => {
    expect(pocketPosition(standardNine, 8)).toEqual({ column: 1, row: 2 });
  });

  it('rejects invalid pocket positions and numbers', () => {
    expect(() => pocketNumber(standardNine, { column: 3, row: 0 })).toThrow(RangeError);
    expect(() => pocketPosition(standardNine, 10)).toThrow(RangeError);
  });

  it('rounds physical dimensions using the target PPI', () => {
    expect(millimetersToPixels(63.5, 300)).toBe(750);
    expect(millimetersToPixels(88.9, 300)).toBe(1050);
  });
});
