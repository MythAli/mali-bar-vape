// MAIN IMPORTS
import { useState, useEffect } from 'react';
import Cookie from 'js-cookie';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const EXPIRATION_TIME = 86400000;
// 86400000 = 1 day in ms

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN HOOK FUNCTION
  +++++++++++++++++++++++++++++++++++++++++++ */
const useVerified: () => [
  verified: boolean,
  verify: () => void,
  deny: () => void,
] = () => {
  const [verified, setVerified] = useState(true);

  const verify = () => {
    setVerified(() => true);
    Cookie.set('verified', 'yes', {
      expires: new Date(new Date().getTime() + EXPIRATION_TIME),
    });
  };

  const deny = () => {
    window.location.href = 'https://google.com';
  };

  useEffect(() => {
    if (Cookie.get('verified')) {
      return;
    }
    setTimeout(() => setVerified(() => false), 100);
  });

  return [verified, verify, deny];
};

export default useVerified;
