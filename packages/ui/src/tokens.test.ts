import { describe, expect, it } from 'vitest';

import { createTheme, tokens } from './tokens';

describe('design tokens', () => {
  it('exposes matching light and dark semantic contracts', () => {
    expect(Object.keys(tokens.colors.light).sort()).toEqual(Object.keys(tokens.colors.dark).sort());
    expect(createTheme('light').colors.background).toBe('#f7f5f1');
  });
});
