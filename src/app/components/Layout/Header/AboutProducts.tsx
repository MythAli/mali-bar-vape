// MAIN IMPORTS
import { FC, Fragment, useState, useRef, memo } from 'react';
import styled, { css } from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../../utils/imageLoaders';
import { CSSTransition } from 'react-transition-group';
import { BiLeftArrowAlt, BiRightArrowAlt } from 'react-icons/bi';

// TS IMPORTS
import { AnimationTiming, ImageProps } from '../../../../common/types';

// CSS IMPORTS
import {
  HEADERS_TOTAL_HEIGHT,
  HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320,
  HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000,
} from '.';

import {
  fadedIn,
  fadedOut,
  fadeIn,
  fadeOut,
} from '../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
// ANIMATION TIMINGS
const ABOUT_PRODUCTS_ANIMATION_TIMING: AnimationTiming = {
  enter: 500,
  exit: 500,
};
const IMAGE_ANIMATION_TIMING: AnimationTiming = { enter: 1000, exit: 1000 };

const NUMBER_OF_IMAGES = 2;
const images: ImageProps[] = [];
for (let i = 1; i <= NUMBER_OF_IMAGES; i++) {
  const image = {
    src: `aboutProducts/${i}.jpeg`,
    alt: 'About Our Product',
  };
  images.push(image);
}

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  --about-products-height: ${() => `calc(100vh - ${HEADERS_TOTAL_HEIGHT}rem)`};

  @media (max-width: 320px) {
    --about-products-height: ${() =>
      `calc(100vh - ${HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320}rem)`};
  }

  @media (min-width: 1000px) {
    --about-products-height: ${() =>
      `calc(100vh - ${HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000}rem)`};
  }

  @keyframes openAboutProducts {
    0% {
      transform: scale(0);
    }
    100% {
      transform: scale(1);
    }
  }

  @keyframes closeAboutProducts {
    0% {
      transform: scale(1);
    }
    100% {
      transform: scale(0);
    }
  }

  .about-products-opened {
    transform: scale(1);
  }

  .about-products-open {
    animation: openAboutProducts ${`${ABOUT_PRODUCTS_ANIMATION_TIMING.enter}ms`}
      ease-out forwards;
  }

  .about-products-close {
    animation: closeAboutProducts ${`${ABOUT_PRODUCTS_ANIMATION_TIMING.exit}ms`}
      ease-in forwards;
  }

  .image-fade-in {
    animation: ${fadeIn} ${`${IMAGE_ANIMATION_TIMING.enter}ms`} ease-out
      forwards;
  }

  .image-faded-in {
    ${fadedIn}
  }

  .image-fade-out {
    animation: ${fadeOut} ${`${IMAGE_ANIMATION_TIMING.exit}ms`} ease-in forwards;
  }

  .image-faded-out {
    ${fadedOut}
  }

  .about-products-div {
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    top: ${() => `${HEADERS_TOTAL_HEIGHT}rem`};
    right: 0;
    background-color: rgba(0, 0, 0, 0.8);
    width: 100%;
    height: var(--about-products-height);
    /* min-height: 80rem; */
    transform-origin: top right;
    z-index: 50;

    @media (max-width: 320px) {
      top: ${() => `${HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320}rem`};
    }

    @media (min-width: 1000px) {
      top: ${() => `${HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000}rem`};
    }

    @media (max-width: 1056px) {
      /* height: calc(100vw * (756 / 1056)); */
      min-height: calc(100vw * (756 / 1056));
    }
  }
`;

const AboutProductsButton = styled.button.attrs<{ aboutProducts: boolean }>(
  ({ aboutProducts }) => {
    return {
      aboutProducts,
    };
  },
)<{ aboutProducts: boolean }>`
  position: absolute;
  top: ${() => `${HEADERS_TOTAL_HEIGHT}rem`};
  right: 0;
  width: 8rem;
  height: 8rem;
  padding-left: 1.5rem;
  padding-bottom: 1.5rem;
  font-size: 1.4rem;
  background-color: ${({ aboutProducts }) =>
    aboutProducts ? `var(--main-grey)` : 'var(--main-black)'};
  border-bottom-left-radius: 100%;
  outline: none;
  border: none;
  border-left: 1px solid;
  border-bottom: 1px solid;
  border-color: ${({ aboutProducts }) =>
    aboutProducts ? `var(--main-lblue)` : 'transparent'};
  cursor: pointer;
  color: var(--main-white);
  transition: color 200ms ease,
    border-color ${`${ABOUT_PRODUCTS_ANIMATION_TIMING.enter}ms`} ease,
    background-color ${`${ABOUT_PRODUCTS_ANIMATION_TIMING.enter}ms`} ease;
  z-index: 51;

  &:hover {
    color: var(--main-lblue);
  }

  @media (max-width: 320px) {
    top: ${() => `${HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320}rem`};
  }

  @media (min-width: 1000px) {
    top: ${() => `${HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000}rem`};
  }
`;

const ImageDivStyle = styled.div.attrs<{ index: number }>(({ index }) => {
  return {
    index,
  };
})<{ index: number }>`
  ${({ index }) =>
    index === 1
      ? css`
          position: relative;
          opacity: 1;
        `
      : css`
          position: absolute;
          opacity: 0;
        `}
`;

const Button = styled.button`
  position: absolute;
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  font-size: 2.5rem;
  background-color: transparent;
  cursor: pointer;
  z-index: 2;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 3rem;
    height: 3rem;
    background-color: var(--main-white);
    border-radius: 50%;
    z-index: -1;
  }
  @media (min-width: 300px) {
    font-size: 3rem;
    &::after {
      width: 3.5rem;
      height: 3.5rem;
    }
  }

  @media (min-width: 650px) {
    font-size: 3.5rem;
    &::after {
      width: 4rem;
      height: 4rem;
    }
  }

  @media (min-width: 900px) {
    font-size: 4rem;
    &::after {
      width: 4.5rem;
      height: 4.5rem;
    }
  }
`;

const ButtonLeft = styled(Button)`
  left: 5%;

  @media (min-width: 1056px) {
    left: calc(5% + (100vw - 1056px) / 2);
  }
`;

const ButtonRight = styled(Button)`
  right: 5%;

  @media (min-width: 1056px) {
    right: calc(5% + (100vw - 1056px) / 2);
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  FUNCTION COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */

const ImageDiv: FC<{
  num: number;
  imageID: number;
  src: string;
  alt: string;
}> = ({ num, imageID, src, alt }) => {
  const transitionRef = useRef(null); /* To get rid of the DomMode error */

  return (
    <CSSTransition
      in={num === imageID}
      timeout={IMAGE_ANIMATION_TIMING}
      // mountOnEnter
      // unmountOnExit
      classNames={{
        enterActive: 'image-fade-in',
        enterDone: 'image-faded-in',
        exitActive: 'image-fade-out',
        exitDone: 'image-faded-out',
      }}
      nodeRef={transitionRef}
    >
      <ImageDivStyle index={num} ref={transitionRef}>
        <Image
          loader={imageLoader}
          src={src}
          alt={alt}
          layout='intrinsic'
          width={1056}
          height={756}
        />
      </ImageDivStyle>
    </CSSTransition>
  );
};

const AboutProducts: FC = () => {
  const [imageID, setImageID] = useState(1);

  const switchImageLeft = () => {
    setImageID(imageID => (imageID > 1 ? imageID - 1 : NUMBER_OF_IMAGES));
  };

  const switchImageRight = () => {
    setImageID(imageID => (imageID < NUMBER_OF_IMAGES ? imageID + 1 : 1));
  };

  return (
    <Fragment>
      <ButtonLeft onClick={switchImageLeft}>
        <BiLeftArrowAlt />
      </ButtonLeft>
      {images.map(({ src, alt }, i) => (
        <ImageDiv key={i} num={i + 1} src={src} alt={alt} imageID={imageID} />
      ))}
      <ButtonRight onClick={switchImageRight}>
        <BiRightArrowAlt />
      </ButtonRight>
    </Fragment>
  );
};

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const [aboutProducts, showAboutProducts] = useState(false);

  const setShowAboutProducts = () => {
    showAboutProducts(current => !current);
  };

  const transitionRef = useRef(null); /* To get rid of the DomMode error */
  return (
    <Wrapper>
      <AboutProductsButton
        aboutProducts={aboutProducts}
        onClick={setShowAboutProducts}
      >
        About
        <br /> Products
      </AboutProductsButton>
      <CSSTransition
        in={aboutProducts}
        timeout={ABOUT_PRODUCTS_ANIMATION_TIMING}
        mountOnEnter
        unmountOnExit
        classNames={{
          enterActive: 'about-products-open',
          enterDone: 'about-products-opened',
          exitActive: 'about-products-close',
        }}
        nodeRef={transitionRef}
      >
        <div className='about-products-div' ref={transitionRef}>
          <AboutProducts />
        </div>
      </CSSTransition>
    </Wrapper>
  );
};

export default memo(Main);
