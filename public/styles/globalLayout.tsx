import { FC, Fragment } from 'react';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
html,
body {
  width: 100%;
  /* width: 100vw;
  min-width: 100vw; */
  box-sizing: border-box;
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

:root {
  --main-black: hsl(240, 7%, 5%);
  --main-white: hsl(0, 0%, 100%);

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
