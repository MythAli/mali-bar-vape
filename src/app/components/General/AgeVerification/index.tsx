// MAIN IMPORTS
import { FC, useRef, memo } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../../utils/imageLoaders';
import { CSSTransition } from 'react-transition-group';

// FUNCTION COMPONENTS IMPORTS
import Cover from '../../UI/functionComponents/ShadeCover';

// CSS IMPORTS
import {
  topModuleOpened,
  openModuleTop,
  closeModuleTop,
  animationTimingTop,
} from '../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  .wrapper-div {
    width: 85%;
    position: absolute;
    top: 10rem;
    left: 50%;
    text-align: center;
    padding: 1rem;
    background-color: var(--main-white);
    z-index: 1050;
    font-family: sans-serif;

    .alert-title {
      color: var(--main-white);
      background-color: var(--warning-red);
      font-size: 2rem;
      padding: 0.5rem;
    }

    .alert-message-1,
    .alert-message-2 {
      font-size: 1.5rem;
    }

    .alert-message-1 {
      margin-bottom: 1rem;
    }

    .alert-message-2 {
      margin-bottom: 2rem;
    }

    .colored-text {
      color: var(--warning-red);
      font-weight: bolder;
    }

    .yes-button,
    .no-button {
      padding: 1rem;
      margin-bottom: 2rem;
      width: 85%;
      font-size: 1.5rem;
      cursor: pointer;
    }

    .yes-button {
      color: var(--main-white);
      background-color: var(--warning-red);
      border: none;
    }

    .no-button {
      background-color: var(--main-white);
      border: 0.5px solid var(--main-lgrey);
    }

    @media (min-width: 1000px) {
      width: 85rem;
      .button-div {
        display: flex;
        align-items: center;
        justify-content: space-evenly;

        & > button {
          width: 45%;
        }
      }
    }
  }

  .age-verification-opened {
    ${topModuleOpened}
  }

  .age-verification-open {
    animation: ${openModuleTop} ${`${animationTimingTop.enter}ms`} ease-out
      forwards;
  }

  .age-verification-close {
    animation: ${closeModuleTop} ${`${animationTimingTop.exit}ms`} ease-in
      forwards;
  }
`;

const Logo = styled.div`
  --asp-ratio: 490 / 547;

  margin: auto;
  margin-top: 1rem;
  position: relative;
  aspect-ratio: var(--asp-ratio);
  width: 8rem;
  height: calc(8rem / (var(--asp-ratio)));
  // For browsers that don't support aspect ratio
  margin-bottom: 1rem;
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{
  verified: boolean;
  verify: () => void;
  deny: () => void;
}> = ({ verified, verify, deny }) => {
  const transitionRef = useRef(null);

  return (
    <Wrapper>
      <Cover
        show={!verified}
        animationTiming={animationTimingTop}
        zIndex={1000}
      />
      <CSSTransition
        in={!verified}
        timeout={animationTimingTop}
        mountOnEnter
        unmountOnExit
        classNames={{
          enterActive: 'age-verification-open',
          enterDone: 'age-verification-opened',
          exitActive: 'age-verification-close',
        }}
        nodeRef={transitionRef}
      >
        <div className='wrapper-div' ref={transitionRef}>
          <p className='alert-title'>Please Verify Your Age</p>
          <Logo>
            <Image
              loader={imageLoader}
              src='logo/main-black.png'
              alt='Logo'
              layout='fill'
              sizes='8rem'
            />
          </Logo>
          <p className='alert-message-1'>
            The products available on this website are{' '}
            <span className='colored-text'>
              age-restricted and intended for adults of legal smoking age only.
            </span>
          </p>
          <p className='alert-message-2'>
            By entering our website, you affirm that you are of legal smoking
            age in your jurisdication and you agree to be Age Verified
          </p>
          <div className='button-div'>
            <button onClick={verify} className='yes-button'>
              YES, I AM OVER 21
            </button>
            <button onClick={deny} className='no-button'>
              NO, I AM UNDER 21
            </button>
          </div>
        </div>
      </CSSTransition>
    </Wrapper>
  );
};

export default memo(Main);
