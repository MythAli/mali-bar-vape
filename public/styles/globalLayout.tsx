import { FC, Fragment } from 'react';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
html,
body {
  width: 100%;
  /* width: 100vw;
  min-width: 100vw; */
  box-sizing: border-box;
  /* overflow: hidden; */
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

:root {
  --main-black: hsl(240, 7%, 5%);
  --main-white: hsl(0, 0%, 100%);
  --main-green: hsl(115, 88%, 36%);
  --main-blue: hsl(222, 100%, 51%);
  --main-lblue: hsl(183, 98%, 56%);
  --main-yellow: hsl(43, 99%, 51%);
  --main-red: hsl(15, 97%, 51%); 
  --main-grey: grey;

  --warning-red: darkred;

  --nav-1-bg-color: var(--main-black);
  --nav-1-text-color: var(--main-white);
  --nav-2-bg-color: var(--main-white);
  --nav-2-text-color: var(--main-black);
}
`;

const GlobalLayout: FC = ({ children }) => {
  return (
    <Fragment>
      <GlobalStyle />
      {children}
    </Fragment>
  );
};

export default GlobalLayout;
