// MAIN IMPORTS
import { useState, useEffect, useCallback } from 'react';

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN HOOK FUNCTION
  +++++++++++++++++++++++++++++++++++++++++++ */
const useScroll2 = () => {
  const [scrollY, setScrollY] = useState(0);

  const onScroll = useCallback(() => {
    setScrollY(window.pageYOffset);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
    };
  }, []);

  return [scrollY];
};

export default useScroll2;
