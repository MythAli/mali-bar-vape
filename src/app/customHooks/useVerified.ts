import { useState, useEffect } from 'react';
import Cookie from 'js-cookie';

const useVerified: () => [
  verified: boolean,
  verify: () => void,
  deny: () => void,
] = () => {
  const [verified, setVerified] = useState(true);

  const verify = () => {
    setVerified(() => true);
    Cookie.set('verified', 'yes', {
      expires: new Date(new Date().getTime() + 6000),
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
