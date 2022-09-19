// MAIN IMPORTS
import { FC, Fragment } from 'react';
import { createGlobalStyle } from 'styled-components';

import {
  openModalTop,
  closeModalTop,
  FadeIn,
  FadeOut,
  animationTimingTop,
} from './keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  Creating Global Style
  +++++++++++++++++++++++++++++++++++++++++++ */
const GlobalStyle = createGlobalStyle<{ theme: { dp: boolean } }>`
html,
body {
  width: 100%;
  /* width: 100vw;
  min-width: 100vw; */
  box-sizing: border-box;
  overflow-y: ${props => (props.theme.dp ? 'hidden' : 'auto')};
  overflow-x: hidden;
  font-size: 10px;
  font-family: 'Didact Gothic', sans-serif;
  
}

a {
  color: inherit;
  text-decoration: none;
}

*, *::before, *::after {
  box-sizing: inherit;
  padding: 0;
  margin: 0;
}


/* For Age Verification Popup */
.transition-wrapper{
  width: 85%;
  position: absolute;
  top: 10rem;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  padding: 1rem;
  background-color: var(--main-white);
  z-index: 1050;
  font-family: sans-serif;

  @media (min-width: 1000px) {
    width: 85rem;
  }
}

.transition-cover-wrapper {
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0);
  opacity: 0.5;
  z-index: 1000;
}

.age-verification-open {
  animation: ${openModalTop} ${`${animationTimingTop.enter}ms`} ease-out forwards;
}

.age-verification-close {
  animation: ${closeModalTop} ${`${animationTimingTop.exit}ms`} ease-in forwards;
}

.cover-open {
  animation: ${FadeIn} ${`${animationTimingTop.enter}ms`} ease-out forwards;
}

.cover-close {
  animation: ${FadeOut} ${`${animationTimingTop.enter}ms`} ease-in forwards;
}


/* Vars */
:root {
  --main-black: hsl(0, 0%, 0%);
  --main-white: hsl(0, 0%, 100%);
  --main-green: hsl(115, 88%, 36%);
  --main-blue: hsl(222, 100%, 51%);
  --main-lblue: hsl(183, 98%, 56%);
  --main-yellow: hsl(43, 99%, 51%);
  --main-red: hsl(15, 97%, 51%);
  --main-purple: hsl(262, 100%, 49%);
  --main-grey: hsl(0, 0% , 90%);

  --warning-red: darkred;

  --nav-1-bg-color: var(--main-black);
  --nav-1-text-color: var(--main-white);
  --nav-2-bg-color: var(--main-white);
  --nav-2-text-color: var(--main-black);
  --nav-3-bg-color: var(--main-grey);
  --nav-3-text-color: var(--main-black);
}
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN EXPORT
  +++++++++++++++++++++++++++++++++++++++++++ */
const GlobalLayout: FC = ({ children }) => {
  return (
    <Fragment>
      <GlobalStyle />
      {children}
    </Fragment>
  );
};

export default GlobalLayout;
