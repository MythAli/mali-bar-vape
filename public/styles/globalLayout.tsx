// MAIN IMPORTS
import { FC, Fragment } from 'react';
import { createGlobalStyle } from 'styled-components';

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
