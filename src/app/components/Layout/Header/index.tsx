// MAIN IMPORTS
import { FC, useRef, memo } from 'react';
import styled from 'styled-components';
import { CSSTransition } from 'react-transition-group';
import { useSelector } from 'react-redux';

// SLIDER STATE REDUCER
import { selectSliderState } from '../../../../store/sliderSlice';

// FUNCTION COMPONENTS IMPORTS
import Header1 from './Header1';
import Header2 from './Header2';
import SlideInHeader from './SlideInHeader';

// TS IMPORTS
import { AnimationTiming } from '../../../../common/types';

// CSS CHUNKS IMPORTS
import {
  openModalRight,
  closeModalRight,
} from './../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
export const header1Height = 12; /* rem */
export const header1MediaMin1000Height = 6; /* rem */
export const header2Height = 10; /* rem */
export const header2MediaMax320Height = 18; /* rem */
export const headersTotalHeight = header1Height + header2Height;
export const headersTotalHeightMediaMin1000 =
  header1MediaMin1000Height + header2Height;
export const headersTotalHeightMediaMax320 =
  header1Height + header2MediaMax320Height;
const animationTiming: AnimationTiming = {
  enter: 400,
  exit: 400,
};

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{ tp: number; tpMediaMax320: number }>(
  ({ tp, tpMediaMax320 }) => {
    return {
      tp,
      tpMediaMax320,
    };
  },
)<{ tp: number; tpMediaMax320: number }>`
  .transition-wrapper {
    height: 100vh;
    width: 100vw;
    position: absolute;
    top: ${({ tp }) => `${tp}rem`}; /* Heights of Header1 + Header2 */
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100;
    background-color: var(--main-white);
    transform: translateX(0);
    /* overflow-y: auto; */

    @media (max-width: 320px) {
      top: ${({ tpMediaMax320 }) => `${tpMediaMax320}rem`};
    }
  }

  .slidein-header-open {
    animation: ${openModalRight} ${`${animationTiming.enter}ms`} ease-out
      forwards;
  }

  .slidein-header-close {
    animation: ${closeModalRight} ${`${animationTiming.exit}ms`} ease-in
      forwards;
  }

  @media (min-width: 1000px) {
    .transition-wrapper {
      display: none;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const showMenu = useSelector(selectSliderState);

  const transitionRef = useRef(null); /* To get rid of the DomMode error */
  return (
    <Wrapper
      tp={headersTotalHeight}
      tpMediaMax320={headersTotalHeightMediaMax320}
    >
      <Header1
        className='header-1'
        hei={header1Height}
        heiMediaMin1000={header1MediaMin1000Height}
      />
      <Header2
        className='header-2'
        hei={header2Height}
        heiMediaMax320={header2MediaMax320Height}
      />
      <CSSTransition
        in={showMenu}
        timeout={animationTiming}
        mountOnEnter
        unmountOnExit
        classNames={{
          enterActive: 'slidein-header-open',
          exitActive: 'slidein-header-close',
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

export default memo(Main);
