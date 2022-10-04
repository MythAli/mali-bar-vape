// MAIN IMPORTS
import { FC, useState, useRef, memo } from 'react';
import styled from 'styled-components';
import { CSSTransition } from 'react-transition-group';
import { useSelector } from 'react-redux';

// SLIDER STATE REDUCER
import { selectSliderState } from '../../../../store/sliderSlice';

// FUNCTION COMPONENTS IMPORTS
import Header1 from './Header1';
import Header2 from './Header2';
import SlideInHeader from './SlideInHeader';
import AboutProducts from './AboutProducts';

// CUSTOM HOOKS IMPORTS
import useScroll2 from '../../../customHooks/useScroll2';

// TS IMPORTS
import { AnimationTiming } from '../../../../common/types';

// CSS CHUNKS IMPORTS
import {
  rightModuleOpened,
  openModuleRight,
  closeModuleRight,
} from './../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
// CSS SIZES
export const header1Height = 12; /* rem */
export const header1MediaMin1000Height = 6; /* rem */
export const header2Height = 10; /* rem */
export const header2MediaMax320Height = 18; /* rem */
export const headersTotalHeight = header1Height + header2Height;
export const headersTotalHeightMediaMin1000 =
  header1MediaMin1000Height + header2Height;
export const headersTotalHeightMediaMax320 =
  header1Height + header2MediaMax320Height;

// ANIMATION TIMINGS
const slideinHeaderAnimationTiming: AnimationTiming = {
  enter: 400,
  exit: 400,
};

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{
  scrollY: number;
}>(({ scrollY }) => {
  return {
    scrollY,
  };
})<{
  scrollY: number;
}>`
  position: relative;
  width: 100%;
  height: ${() => `${headersTotalHeight}rem`};
  z-index: 50;

  .fixed-div {
    position: ${({ scrollY }) =>
      scrollY >= header1Height * 10 ? 'fixed' : 'relative'};
    top: 0;
    width: 100%;
    z-index: 100;
    .transition-wrapper {
      position: relative;
      height: 100vh;
      min-height: 140rem;
      width: 100vw;
      background-color: var(--main-white);
      z-index: 150;
    }

    .slidein-header-opened {
      ${rightModuleOpened}
    }

    .slidein-header-open {
      animation: ${openModuleRight} ${`${slideinHeaderAnimationTiming.enter}ms`}
        ease-out forwards;
    }

    .slidein-header-close {
      animation: ${closeModuleRight} ${`${slideinHeaderAnimationTiming.exit}ms`}
        ease-in forwards;
    }
  }

  @media (max-width: 320px) {
    height: ${() => `${headersTotalHeightMediaMax320}rem`};
  }

  @media (min-width: 1000px) {
    height: ${() => `${headersTotalHeightMediaMin1000}rem`};
    .fixed-div {
      position: ${({ scrollY }) =>
        scrollY >= header1MediaMin1000Height * 10 ? 'fixed' : 'relative'};
      .transition-wrapper {
        display: none;
      }
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const showMenu = useSelector(selectSliderState);

  const [scrollY] = useScroll2();

  const transitionRef = useRef(null); /* To get rid of the DomMode error */

  return (
    <Wrapper scrollY={scrollY}>
      <Header1 className='header-1' />
      <div className='fixed-div'>
        <Header2 className='header-2' />
        <CSSTransition
          in={showMenu}
          timeout={slideinHeaderAnimationTiming}
          mountOnEnter
          unmountOnExit
          classNames={{
            enterActive: 'slidein-header-open',
            enterDone: 'slidein-header-opened',
            exitActive: 'slidein-header-close',
          }}
          nodeRef={transitionRef}
        >
          <div className='transition-wrapper' ref={transitionRef}>
            <SlideInHeader />
          </div>
        </CSSTransition>
      </div>
      <AboutProducts />
    </Wrapper>
  );
};

export default memo(Main);
