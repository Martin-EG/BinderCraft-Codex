import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { BinderTemplatePicker } from './BinderTemplatePicker';

describe('BinderTemplatePicker', () => {
  it('submits the selected template and leaf count', () => {
    const onCreate = vi.fn();
    render(<BinderTemplatePicker leafCount={1} onCreate={onCreate} templateKey="standard-9" />);

    fireEvent.change(screen.getByLabelText('Template'), { target: { value: 'compact-4' } });
    fireEvent.change(screen.getByLabelText('Hojas'), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'Crear binder' }));

    expect(onCreate).toHaveBeenCalledWith('compact-4', 3);
  });
});
