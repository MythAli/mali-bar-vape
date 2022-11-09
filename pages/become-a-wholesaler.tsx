// MAIN IMPORTS
import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import Wholesale from '../src/app/components/Pages/Wholesale';

// STYLED COMPONENTS IMPORTS
import TMWrapper from '../src/app/components/UI/styledComponents/TopMarginedWrapper';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled(TMWrapper)`
  text-align: center;

  .title {
    margin-bottom: 3rem;
    font-size: 4rem;
  }

  .sub-title {
    width: 90%;
    margin: auto;
    font-size: 1.7rem;
    opacity: 0.8;
    margin-bottom: 3rem;
  }

  @media (min-width: 350px) {
    .sub-title {
      margin-bottom: 5rem;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  PAGE COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: NextPage = () => {
  return (
    <Wrapper>
      <p className='title'>Become a Wholesaler</p>
      <p className='sub-title'>
        Please leave us the following information, and our team will try to get
        back to you as soon as possible.
      </p>
      <Wholesale source='Wholesale Request' />
    </Wrapper>
  );
};

export default Main;
