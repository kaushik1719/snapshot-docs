import { useState } from 'react';
import Tesseract from 'tesseract.js';

export const useOCR = () => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const extractText = async (image) => {
    setLoading(true);
    const { data: { text } } = await Tesseract.recognize(image, 'eng', {
      logger: m => {
        if (m.status === 'recognizing text') setProgress(Math.floor(m.progress * 100));
      }
    });
    setLoading(false);
    return text;
  };

  return { extractText, loading, progress };
};