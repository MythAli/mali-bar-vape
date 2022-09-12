// MAIN IMPORTS
import React, { FC, useState } from 'react';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import Header1 from './Header1';
import Header2 from './Header2';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div``;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenuHandler = (): void => {
    setShowMenu(current => !current);
  };

  return (
    <Wrapper>
      <Header1 className='header-1' />
      <Header2
        className='header-2'
        showMenu={showMenu}
        onToggleClick={toggleMenuHandler}
      />
    </Wrapper>
  );
};

export default Main;
