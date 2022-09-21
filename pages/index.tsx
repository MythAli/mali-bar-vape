// MAIN IMPORTS
import { useState, useEffect } from 'react';
import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';
import Cookie from 'js-cookie';

// FUNCTION COMPONENTS IMPORTS
import AgeVerification from '../src/app/components/AgeVerification';
import HomePage from '../src/app/components/HomePage';

// UTILS IMPORT
// import { parseCookies } from '../src/app/utils/parseCookies';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div``;

/* +++++++++++++++++++++++++++++++++++++++++++
  TEMPORARY DEMO DATA
  +++++++++++++++++++++++++++++++++++++++++++ */

/* +++++++++++++++++++++++++++++++++++++++++++
  PAGE COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: NextPage = () => {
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

  return (
    <Wrapper>
      <AgeVerification verified={verified} verify={verify} deny={deny} />
      <HomePage />
    </Wrapper>
  );
};

// Main.getInitialProps = ({ req }) => {
//   const cookies = parseCookies(req);

//   return { alreadyVerified: cookies.verified };
// };

export default Main;
