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
import Header3 from './Header3';
import SlideInHeader from './SlideInHeader';

// CSS CHUNKS IMPORTS
import {
  openModalRight,
  closeModalRight,
} from './../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
export const header1Height = 5; /* rem */
export const header2Height = 11; /* rem */
export const header2Media320Height = 18; /* rem */
export const header3Height = 5.65; /* rem */
export const header3Media320Height = 17.25; /* rem */
export const slideInHeaderTop = header1Height + header2Height + header3Height;
export const slideInHeaderMedia320Top =
  header1Height + header2Media320Height + header3Media320Height;
const animationTiming = {
  enter: 400,
  exit: 400,
};

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{ tp: number; tpMedia320: number }>(
  ({ tp, tpMedia320 }) => {
    return {
      tp,
      tpMedia320,
    };
  },
)<{ tp: number; tpMedia320: number }>`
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
      top: ${({ tpMedia320 }) => `${tpMedia320}rem`};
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
    <Wrapper tp={slideInHeaderTop} tpMedia320={slideInHeaderMedia320Top}>
      <Header1 className='header-1' hei={header1Height} />
      <Header2
        className='header-2'
        hei={header2Height}
        heiMedia320={header2Media320Height}
      />
      <Header3
        className='header-3'
        hei={header3Height}
        heiMedia320={header3Media320Height}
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
