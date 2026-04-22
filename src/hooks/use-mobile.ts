import { useState, useEffect } from 'react';

export const useMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const touchSupport = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      
      setIsMobile(userAgent || window.innerWidth < 768);
      setIsTouch(touchSupport);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return { isMobile, isTouch };
};
