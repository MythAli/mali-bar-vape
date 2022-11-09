// MAIN IMPORTS
import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';

// STYLED COMPONENTS IMPORTS
import TMWrapper from '../src/app/components/UI/styledComponents/TopMarginedWrapper';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled(TMWrapper)`
  h1 {
    font-size: 5rem;
    text-align: center;
    padding: 5rem;
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  PAGE COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: NextPage = () => {
  return (
    <Wrapper>
      <h1>We&apos;re sorry, something went wrong :(</h1>
    </Wrapper>
  );
};

export default Main;
