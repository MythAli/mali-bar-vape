// MAIN IMPORTS
import { keyframes, css } from 'styled-components';

// TS IMPORTS
import { AnimationTiming } from '../../src/common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  NOTES:
  +++++++++++++++++++++++++++++++++++++++++++ */
/* When using keythese wiht CSSTransition, define an animation timing object with "enter" and "exit" time props like shown below:
const moduleAnimationTiming = {
  enter: 400,
  exit: 400,
};

Then pass it to the CSSTransition like this <CSSTransition timeout={animationTiming} />, and use those values in the classes (could be name whatever) "ModuleHeaderOpen", "ModuleHeaderClosed"
*/

/* +++++++++++++++++++++++++++++++++++++++++++
  SLIDE IN HEADER KEYFRAMES
  +++++++++++++++++++++++++++++++++++++++++++ */
export const rightModuleOpened = css`
  transform: translateX(0);
`;
export const rightModuleClosed = css`
  transform: translateX(100vw);
`;
export const openModuleRight = keyframes`
    0% {
      ${rightModuleClosed}
    }
    100% {
      ${rightModuleOpened}
    }
`;

export const closeModuleRight = keyframes`
    0% {
      ${rightModuleOpened}
    }
    100% {
      ${rightModuleClosed}
    }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  AGE VERIFICATION KEYFRAMES
  +++++++++++++++++++++++++++++++++++++++++++ */
export const topModuleOpened = css`
  transform: translate(-50%, 0);
  opacity: 1;
`;
export const topModuleClosed = css`
  transform: translate(-50%, -10rem);
  opacity: 0;
`;
export const openModuleTop = keyframes`
    0% {
      ${topModuleClosed}
    }
    100% {
      ${topModuleOpened}
    }
`;

export const closeModuleTop = keyframes`
    0% {
      ${topModuleOpened}
    }
    100% {
      ${topModuleClosed}
    }
`;

export const animationTimingTop: AnimationTiming = {
  enter: 800,
  exit: 800,
};

/* +++++++++++++++++++++++++++++++++++++++++++
  AGE VERIFICATION COVER FADING KEYFRAMES
  +++++++++++++++++++++++++++++++++++++++++++ */
export const partiallyFadedIn = css`
  opacity: 0.5;
`;
export const partiallyFadedOut = css`
  opacity: 0;
`;
export const partialFadeIn = keyframes`
    0% {
      ${partiallyFadedOut}
    }
    100% {
      ${partiallyFadedIn}
    }
`;

export const partialFadeOut = keyframes`
    0% {
      ${partiallyFadedIn}
    }
    100% {
      ${partiallyFadedOut}
    }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  IMAGE FADING
  +++++++++++++++++++++++++++++++++++++++++++ */
export const fadedIn = css`
  opacity: 1;
`;
export const fadedOut = css`
  opacity: 0;
`;

export const fadeIn = keyframes`
  0% {
    ${fadedOut}
  }
  100% {
    ${fadedIn}
  }
`;

export const fadeOut = keyframes`
  0% {
    ${fadedIn}
  }
  100% {
    ${fadedOut}
  }
`;
