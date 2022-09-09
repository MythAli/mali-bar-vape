// MAIN IMPORTS
import React, { FC } from 'react';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import Header1 from './Header1';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div``;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  return (
    <Wrapper>
      <Header1 className='header-1' />
    </Wrapper>
  );
};

export default Main;
