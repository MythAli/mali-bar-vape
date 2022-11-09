// MAIN IMPORTS
import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import ReportCounterfeit from '../src/app/components/Pages/ReportCounterfeit';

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
      <p className='title'>Counterfeit Report</p>
      <p className='sub-title'>
        If you believe you have found a counterfeit product, please fill out the below form so we can take the appropraite action.
      </p>
      <ReportCounterfeit source='Counterfeit Report' />
    </Wrapper>
  );
};

export default Main;
