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
export const HEADER_1_HEIGHT = 12; /* rem */
export const HEADER_1_MEDIA_MIN_1000_HEIGHT = 6; /* rem */
export const HEADER_2_HEIGHT = 10; /* rem */
export const HEADER_2_MEDIA_MAX_320_HEIGHT = 18; /* rem */
export const HEADERS_TOTAL_HEIGHT = HEADER_1_HEIGHT + HEADER_2_HEIGHT;
export const HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000 =
  HEADER_1_MEDIA_MIN_1000_HEIGHT + HEADER_2_HEIGHT;
export const HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320 =
  HEADER_1_HEIGHT + HEADER_2_MEDIA_MAX_320_HEIGHT;

// ANIMATION TIMINGS
const SLIDEIN_HEADER_ANIMATION_TIMING: AnimationTiming = {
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
  height: ${() => `${HEADERS_TOTAL_HEIGHT}rem`};
  z-index: 50;

  .fixed-div {
    position: ${({ scrollY }) =>
      scrollY >= HEADER_1_HEIGHT * 10 ? 'fixed' : 'relative'};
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
      animation: ${openModuleRight}
        ${`${SLIDEIN_HEADER_ANIMATION_TIMING.enter}ms`} ease-out forwards;
    }

    .slidein-header-close {
      animation: ${closeModuleRight}
        ${`${SLIDEIN_HEADER_ANIMATION_TIMING.exit}ms`} ease-in forwards;
    }
  }

  @media (max-width: 320px) {
    height: ${() => `${HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320}rem`};
  }

  @media (min-width: 1000px) {
    height: ${() => `${HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000}rem`};
    .fixed-div {
      position: ${({ scrollY }) =>
        scrollY >= HEADER_1_MEDIA_MIN_1000_HEIGHT * 10 ? 'fixed' : 'relative'};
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
          timeout={SLIDEIN_HEADER_ANIMATION_TIMING}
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
