import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import HomePage from './page';

describe('landing page', () => {
  it('presents the product and links to the workspace route', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { name: 'Collect. Arrange. Create.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Abrir workspace' })).toHaveAttribute('href', '/workspace');
    expect(screen.queryByRole('heading', { name: 'Binder workspace' })).not.toBeInTheDocument();
  });
});
