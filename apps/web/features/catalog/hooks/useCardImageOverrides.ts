'use client';

import { useEffect, useState } from 'react';

const storageKey = 'bindercraft:card-image-overrides';

export function useCardImageOverrides() {
  const [images, setImages] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const storedImages = window.localStorage.getItem(storageKey);
      if (storedImages) setImages(JSON.parse(storedImages) as Record<string, string>);
    } catch {
      setImages({});
    }
  }, []);

  const saveImage = (cardId: string, imageDataUrl: string) => {
    setImages((current) => {
      const nextImages = { ...current, [cardId]: imageDataUrl };
      window.localStorage.setItem(storageKey, JSON.stringify(nextImages));
      return nextImages;
    });
  };

  return { images, saveImage };
}
