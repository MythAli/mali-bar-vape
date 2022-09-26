// MAIN IMPORTS
import { keyframes } from 'styled-components';

// TS IMPORTS
import { AnimationTiming } from '../../src/common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  NOTES:
  +++++++++++++++++++++++++++++++++++++++++++ */
/* When using keythese wiht CSSTransition, define an animation timing object with "enter" and "exit" time props like shown below:
const modelAnimationTiming = {
  enter: 400,
  exit: 400,
};

Then pass it to the CSSTransition like this <CSSTransition timeout={animationTiming} />, and use those values in the classes (could be name whatever) "ModalHeaderOpen", "ModalHeaderClosed"
*/

/* +++++++++++++++++++++++++++++++++++++++++++
  SLIDE IN HEADER KEYFRAMES
  +++++++++++++++++++++++++++++++++++++++++++ */
export const openModalRight = keyframes`
    0% {
      transform: translateX(100vw);
    }
    100% {
      /* transform: translateX(0); */
    }
`;

export const closeModalRight = keyframes`
    0% {
      /* transform: translateX(0); */
    }
    100% {
      transform: translateX(100vw);
    }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  AGE VERIFICATION KEYFRAMES
  +++++++++++++++++++++++++++++++++++++++++++ */
export const openModalTop = keyframes`
    0% {
      transform: translate(-50%,-10rem);
      opacity: 0;
    }
    100% {
      transform: translate(-50%, 0);
      opacity: 1;
    }
`;

export const closeModalTop = keyframes`
    0% {
      transform: translate(-50%,0);
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -10rem);
      opacity: 0;
    }
`;

export const animationTimingTop: AnimationTiming = {
  enter: 800,
  exit: 800,
};

/* +++++++++++++++++++++++++++++++++++++++++++
  AGE VERIFICATION COVER FADING KEYFRAMES
  +++++++++++++++++++++++++++++++++++++++++++ */
export const PartialFadeIn = keyframes`
    0% {
      opacity: 0;
    }
    100% {
      opacity: 0.5;
    }
`;

export const PartialFadeOut = keyframes`
    0% {
      opacity: 0.5;
    }
    100% {
      opacity: 0;
    }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  IMAGE FADING
  +++++++++++++++++++++++++++++++++++++++++++ */
export const FadeIn = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

export const FadeOut = keyframes`
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`;
