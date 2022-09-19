// MAIN IMPORTS
import { FC } from 'react';
import styled, { css } from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../utils/imageLoaders';
import { animated, config, useSpring } from '@react-spring/web';

// TS TYPES IMPORTS
import { SliderImageProps } from '../../../common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
const ImageDiv = styled.div.attrs<{ index: number }>(({ index }) => ({
  index,
}))<{ index: number }>`
  position: ${({ index }) => (index === 1 ? 'relative' : 'absolute')};
  /* aspect-ratio: 5472 / 3648; */
  /* width: clamp(8rem, 25vw, 12rem); */
  height: 100vh;
  width: 100vw;
  cursor: pointer;

  img {
    object-fit: cover;
    object-position: 53% 50%;
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const SliderImage: FC<{
  img: SliderImageProps;
  index: number;
}> = ({ img, index }) => {
  const { src, alt, showImage } = img;
  const spring = useSpring({
    from: { opacity: 0 },
    to: {
      opacity: showImage ? 1 : 0,
    },
    config: config.molasses,
  });

  return (
    <animated.div style={spring}>
      <ImageDiv index={index}>
        <Image
          // 5472 × 3648
          // 2736 × 1824
          // 1368 × 912
          // 684 × 456
          // 342 × 228
          // 171 × 114
          loader={imageLoader}
          src={src}
          alt={alt}
          layout='fill'
          // sizes='100vw'
          // width={171}
          // height={114}
        />
      </ImageDiv>
    </animated.div>
  );
};

export default SliderImage;
