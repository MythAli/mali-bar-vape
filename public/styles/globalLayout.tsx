// MAIN IMPORTS
import { FC, Fragment } from 'react';
import { createGlobalStyle } from 'styled-components';

// +++++++++++++++++++++++++++++++++++++++++++
// STYLING IS FOR WIDTH > 200px. ANYTHING UNDER THAT IS NOT GUARANTEED TO LOOK RIGHT.
// +++++++++++++++++++++++++++++++++++++++++++

/* +++++++++++++++++++++++++++++++++++++++++++
  Creating Global Style
  +++++++++++++++++++++++++++++++++++++++++++ */
const GlobalStyle = createGlobalStyle<{ theme: { dp: boolean } }>`
html,
body {
  width: 100%;
  min-width: 100%;
  box-sizing: border-box;
  /* overflow-y: ${props => (props.theme.dp ? 'hidden' : 'auto')}; */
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
  --main-lblue: hsl(173, 75%, 53%);
  --main-yellow: hsl(43, 99%, 51%);
  --main-red: hsl(15, 97%, 51%);
  --main-purple: hsl(262, 100%, 49%);
  --main-grey: hsl(0, 0%, 6.6%);
  --main-lgrey: hsl(0, 0% , 90%);

  --main-hover: var(--main-lblue);

  --success-green: hsl(119, 78%, 36%);

  --warning-red: darkred;

  --error-red: hsl(358, 97%, 52%);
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
