import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { CardImageUploader } from './CardImageUploader';

describe('CardImageUploader', () => {
  it('accepts an image and emits a data URL', async () => {
    const onImageReady = vi.fn();
    render(<CardImageUploader cardName="Pikachu" onImageReady={onImageReady} />);
    const file = new File(['image'], 'pikachu.png', { type: 'image/png' });

    fireEvent.change(screen.getByLabelText('Subir imagen para Pikachu'), { target: { files: [file] } });

    await waitFor(() => expect(onImageReady).toHaveBeenCalledWith(expect.stringContaining('data:image/png')));
    expect(screen.getByText('Imagen cargada')).toBeInTheDocument();
  });

  it('rejects unsupported file types', () => {
    const onImageReady = vi.fn();
    render(<CardImageUploader cardName="Pikachu" onImageReady={onImageReady} />);

    fireEvent.change(screen.getByLabelText('Subir imagen para Pikachu'), {
      target: { files: [new File(['text'], 'pikachu.txt', { type: 'text/plain' })] },
    });

    expect(onImageReady).not.toHaveBeenCalled();
    expect(screen.getByText('Usa una imagen JPEG, PNG o WebP.')).toBeInTheDocument();
  });
});
