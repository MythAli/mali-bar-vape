// MAIN IMPORTS
import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import Contact from '../src/app/components/General/Contact';
import QAndA from '../src/app/components/Pages/QAndA';

// STYLED COMPONENTS IMPORTS
import TMWrapper from '../src/app/components/UI/styledComponents/TopMarginedWrapper';

// STATIC DATA IMPORTS
import { Q_AND_A } from '../src/static';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled(TMWrapper)`
  .q_and_a_div {
    margin-bottom: 5rem;
  }
  .title {
    margin-bottom: 3rem;
    font-size: 4rem;
    text-align: center;
  }

  .title-2 {
    border-top: 0.1px solid rgba(0, 0, 0, 0.3);
    padding-top: 2rem;
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  PAGE COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: NextPage = () => {
  return (
    <Wrapper>
      <div className='q_and_a_div'>
        <p className='title title-1'>Q & A</p>
        {Q_AND_A.map(({ question, answer }, i) => (
          <QAndA question={question} answer={answer} key={i} />
        ))}
      </div>
      <div className='contact_div'>
        <p className='title title-2'>Contact</p>
        <Contact source='FAQ Contact Request' />
      </div>
    </Wrapper>
  );
};

export default Main;
