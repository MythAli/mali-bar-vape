// MAIN IMPORTS
import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import VerifyProduct from '../src/app/components/Pages/VerifyProduct';

// STYLED COMPONENTS IMPORTS
import TMWrapper from '../src/app/components/UI/styledComponents/TopMarginedWrapper';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled(TMWrapper)``;

/* +++++++++++++++++++++++++++++++++++++++++++
  PAGE COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: NextPage = () => {
  return (
    <Wrapper>
      <VerifyProduct />
    </Wrapper>
  );
};

export default Main;
