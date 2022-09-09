import { keyframes } from 'styled-components';

export const openModal = keyframes`
    0% {
      opacity: 0;
      transform: translateY(-10rem);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
`;

export const closeModal = keyframes`
    0% {
      opacity: 1;
      transform: translateY(0);
    }
    100% {
      opacity: 0;
      transform: translateY(-10rem);
    }
`;

export const modlAnimationTiming = {
  enter: 600,
  exit: 500,
};
