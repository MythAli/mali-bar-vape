// MAIN IMPORTS
import React, { FC, useState, useRef } from 'react';
import styled from 'styled-components';
import { CSSTransition } from 'react-transition-group';

// FUNCTION COMPONENTS IMPORTS
import Header1 from './Header1';
import Header2 from './Header2';
import SlideInHeader from './SlideInHeader';

// CSS CHUNKS IMPORTS
import {
  openModal,
  closeModal,
} from './../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  Global Script
  +++++++++++++++++++++++++++++++++++++++++++ */
const animationTiming = {
  enter: 400,
  exit: 400,
};

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{ tp: number }>(({ tp }) => {
  return {
    tp,
  };
})<{ tp: number }>`
  .transition-wrapper {
    position: absolute;
    top: ${({ tp }) => `${tp}rem`}; /* Heights of Header1 + Header2 */
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100;
    background-color: var(--main-white);
  }

  .ModalHeaderOpen {
    animation: ${openModal} ${`${animationTiming.enter}ms`} ease-out forwards;
  }

  .ModalHeaderClosed {
    animation: ${closeModal} ${`${animationTiming.exit}ms`} ease-out forwards;
  }

  @media (min-width: 1000px) {
    .slide-in-header {
      display: none;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  Global Script
  +++++++++++++++++++++++++++++++++++++++++++ */
const Header1Height = 5; /* rem */
const Header2Height = 11; /* rem */
const SlideInHeaderTop = Header1Height + Header2Height;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenuHandler = (): void => {
    setShowMenu(current => !current);
  };

  const transitionRef = useRef(null); /* To get rid of the DomMode error */
  return (
    <Wrapper tp={SlideInHeaderTop}>
      <Header1 className='header-1' hei={Header1Height} />
      <Header2
        className='header-2'
        showMenu={showMenu}
        onToggleClick={toggleMenuHandler}
        hei={Header2Height}
      />
      <CSSTransition
        in={showMenu}
        timeout={animationTiming}
        mountOnEnter
        unmountOnExit
        classNames={{
          enterActive: 'ModalHeaderOpen',
          exitActive: 'ModalHeaderClosed',
        }}
        nodeRef={transitionRef}
      >
        <div className='transition-wrapper' ref={transitionRef}>
          <SlideInHeader />
        </div>
      </CSSTransition>
    </Wrapper>
  );
};

export default Main;
