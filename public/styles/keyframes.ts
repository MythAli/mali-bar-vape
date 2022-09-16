import { keyframes } from 'styled-components';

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

export const openModal = keyframes`
    0% {
      transform: translateX(100vw);
    }
    100% {
      transform: translateX(0);
    }
`;

export const closeModal = keyframes`
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(100vw);
    }
`;
