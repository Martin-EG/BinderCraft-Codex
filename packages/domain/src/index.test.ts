import { describe, expect, it } from 'vitest';

import { createBinder, getTemplate } from './index';

describe('binder domain', () => {
  it('returns an immutable versioned template definition', () => {
    expect(getTemplate('standard-9')).toMatchObject({
      columns: 3,
      rows: 3,
      version: 1,
      maxLeafCount: 20,
    });
  });

  it('creates independent front and back faces for every leaf', () => {
    const binder = createBinder('binder-1', 'My binder', 'compact-4', 2);

    expect(binder.faces).toEqual([
      { id: 'binder-1-leaf-1-front', leafIndex: 0, side: 'front' },
      { id: 'binder-1-leaf-1-back', leafIndex: 0, side: 'back' },
      { id: 'binder-1-leaf-2-front', leafIndex: 1, side: 'front' },
      { id: 'binder-1-leaf-2-back', leafIndex: 1, side: 'back' },
    ]);
  });

  it('rejects unknown templates and invalid leaf counts', () => {
    expect(() => getTemplate('unknown')).toThrow('Unknown binder template');
    expect(() => createBinder('binder-1', 'My binder', 'standard-9', 0)).toThrow(RangeError);
    expect(() => createBinder('binder-1', 'My binder', 'standard-9', 21)).toThrow(RangeError);
  });
});
