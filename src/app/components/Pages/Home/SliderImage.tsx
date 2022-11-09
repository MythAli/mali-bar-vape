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
  HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000 as TOP_SPACE_MEDIA_MIN_1000,
  HEADERS_TOTAL_HEIGHT as TOP_SPACE,
  HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320 as TOP_SPACE_MEDIA_MAX_320,
} from '../../Layout/Header';

/* +++++++++++++++++++++++++++++++++++++++++++
  COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
const ImageDiv = styled.div.attrs<{
  index: number;
}>(({ index }) => ({
  index,
}))<{
  index: number;
}>`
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
  height: ${({}) => `calc(100vh - ${TOP_SPACE * 10}px)`};
  min-height: 800px;
  width: 100vw;

  @media (min-width: 1000px) {
    height: ${({}) => `calc(100vh - ${TOP_SPACE_MEDIA_MIN_1000 * 10}px)`};
    /* height: 100vh; */
  }

  @media (max-width: 320px) {
    height: ${({}) => `calc(100vh - ${TOP_SPACE_MEDIA_MAX_320 * 10}px)`};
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
        enterDone: 'image-faded-in',
        exitActive: 'image-fade-out',
        exitDone: 'image-faded-out',
      }}
      nodeRef={transitionRef}
    >
      <ImageDiv index={index} ref={transitionRef}>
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
