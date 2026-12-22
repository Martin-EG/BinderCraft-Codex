import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import WorkspacePage from './page';

describe('workspace route', () => {
  it('renders the binder workspace independently from the landing page', () => {
    render(<WorkspacePage />);

    expect(screen.getByRole('heading', { name: 'Binder workspace' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cara frontal' })).toBeInTheDocument();
  });
});
