import { useLayoutEffect } from 'react';

// Slides use fixed px sizes and are designed for a window about 1280px high.
// On lower windows (1920x1080, 1366x768) the whole stage is scaled down instead of being clipped.
const DESIGN_HEIGHT = 1280;

export const useStageScale = () => {
  useLayoutEffect(() => {
    const update = () => {
      const scale = Math.min(1, window.innerHeight / DESIGN_HEIGHT);
      document.documentElement.style.setProperty('--stage-scale', String(scale));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
};
