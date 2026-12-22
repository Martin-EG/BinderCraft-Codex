'use client';

import React, { ChangeEvent, useState } from 'react';

import { UploadInput, UploadLabel, UploadStatus } from './CardImageUploader.styles';

interface CardImageUploaderProps {
  cardName: string;
  onImageReady: (imageDataUrl: string) => void;
}

export function CardImageUploader({ cardName, onImageReady }: CardImageUploaderProps) {
  const [status, setStatus] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setStatus('Usa una imagen JPEG, PNG o WebP.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      onImageReady(reader.result);
      setStatus('Imagen cargada');
    };
    reader.onerror = () => setStatus('No se pudo leer la imagen.');
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <UploadLabel htmlFor="card-image-upload">Subir imagen para {cardName}</UploadLabel>
      <UploadInput accept="image/jpeg,image/png,image/webp" id="card-image-upload" onChange={handleChange} type="file" />
      {status ? <UploadStatus role="status">{status}</UploadStatus> : null}
    </div>
  );
}
