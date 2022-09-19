// MAIN IMPORTS
import { useState, useEffect } from 'react';

// TS TYPES IMPORTS
import type { WindowSize } from '../../common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN HOOK FUNCTION
  +++++++++++++++++++++++++++++++++++++++++++ */
function useWindowSize() {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: 0,
    height: 0,
  });

  function handleResize() {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);

      handleResize();

      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);
  return windowSize;
}

export default useWindowSize;
