// MAIN IMPORTS
import { FC, useRef, memo } from 'react';
import styled, { css } from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../../utils/imageLoaders';
import { CSSTransition } from 'react-transition-group';

// TS TYPES IMPORTS
import { SliderImageProps, AnimationTiming } from '../../../../common/types';

// CSS IMPORTS:
import {
  headersTotalHeightMediaMin1000 as topSpaceMediaMin1000,
  headersTotalHeight as topSpace,
  headersTotalHeightMediaMax320 as topSpaceMediaMax320,
} from '../../Layout/Header';

/* +++++++++++++++++++++++++++++++++++++++++++
  COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
const ImageDiv = styled.div.attrs<{
  index: number;
  topSpace: number;
  topSpaceMediaMin1000: number;
  topSpaceMediaMax320: number;
}>(({ index, topSpace, topSpaceMediaMin1000, topSpaceMediaMax320 }) => ({
  index,
  topSpace,
  topSpaceMediaMin1000,
  topSpaceMediaMax320,
}))<{
  index: number;
  topSpace: number;
  topSpaceMediaMin1000: number;
  topSpaceMediaMax320: number;
}>`
  --top-space-media-min-1000: ${({ topSpaceMediaMin1000 }) =>
    `${topSpaceMediaMin1000}rem`};
  --top-space: ${({ topSpace }) => `${topSpace}rem`};
  --top-space-media-max-320: ${({ topSpaceMediaMax320 }) =>
    `${topSpaceMediaMax320}rem`};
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
  top: 0;
  left: 0;
  /* aspect-ratio: 1920/1080; */
  height: calc(100vh - var(--top-space));
  width: 100vw;
  cursor: pointer;

  @media (min-width: 1000px) {
    height: calc(100vh - var(--top-space-media-min-1000));
    /* height: 100vh; */
  }

  @media (max-width: 320px) {
    height: calc(100vh - var(--top-space-media-max-320));
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const SliderImage: FC<{
  img: SliderImageProps;
  index: number;
  showImage: boolean;
  imageAnimationTiming: AnimationTiming;
}> = ({ img, index, showImage, imageAnimationTiming }) => {
  const { src, alt, position } = img;

  const transitionRef = useRef(null); /* To get rid of the DomMode error */

  return (
    <CSSTransition
      in={showImage}
      timeout={imageAnimationTiming}
      // mountOnEnter
      // unmountOnExit
      classNames={{
        enterActive: 'image-fade-in',
        enterDone: 'image-in',
        exitActive: 'image-fade-out',
        exitDone: 'image-out',
      }}
      nodeRef={transitionRef}
    >
      <ImageDiv
        index={index}
        topSpace={topSpace}
        topSpaceMediaMin1000={topSpaceMediaMin1000}
        topSpaceMediaMax320={topSpaceMediaMax320}
        ref={transitionRef}
      >
        <Image
          loader={imageLoader}
          src={src}
          alt={alt}
          layout='fill'
          objectFit='cover'
          objectPosition={position}
          priority
        />
      </ImageDiv>
    </CSSTransition>
  );
};

export default memo(SliderImage);
