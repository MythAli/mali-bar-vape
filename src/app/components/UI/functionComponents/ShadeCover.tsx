// MAIN IMPORTS
import { FC, useRef, memo } from 'react';
import styled, { css } from 'styled-components';
import { CSSTransition } from 'react-transition-group';

// TS IMPORTS
import { AnimationTiming } from '../../../../common/types';

// CSS IMPORTS
import {
  partiallyFadedIn,
  partialFadeIn,
  partialFadeOut,
} from '../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{
  zIndex: number;
  animationTiming: AnimationTiming;
}>(({ zIndex, animationTiming }) => {
  return {
    zIndex,
    animationTiming,
  };
})<{
  zIndex: number;
  animationTiming: AnimationTiming;
}>`
  & > div {
    width: 100vw;
    height: 100vh;
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: rgb(0, 0, 0);
    z-index: ${({ zIndex }) => zIndex};
  }

  .cover-opened {
    ${partiallyFadedIn}
  }

  ${({ animationTiming }) => css`
    .cover-open {
      animation: ${partialFadeIn} ${`${animationTiming.enter}ms`} ease-out
        forwards;
    }
    .cover-close {
      animation: ${partialFadeOut} ${`${animationTiming.enter}ms`} ease-in
        forwards;
    }
  `}
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{
  show: boolean;
  animationTiming: AnimationTiming;
  zIndex: number;
}> = ({ show, animationTiming, zIndex }) => {
  const transitionRef = useRef(null); /* To get rid of the DomMode error */
  return (
    <Wrapper zIndex={zIndex} animationTiming={animationTiming}>
      <CSSTransition
        in={show}
        timeout={animationTiming}
        mountOnEnter
        unmountOnExit
        classNames={{
          enterActive: 'cover-open',
          enterDone: 'cover-opened',
          exitActive: 'cover-close',
        }}
        nodeRef={transitionRef}
      >
        <div ref={transitionRef}></div>
      </CSSTransition>
    </Wrapper>
  );
};

export default memo(Main);
