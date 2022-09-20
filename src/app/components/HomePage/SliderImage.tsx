// MAIN IMPORTS
import { FC, memo } from 'react';
import styled from 'styled-components';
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
  height: 100vh;
  width: 100vw;
  cursor: pointer;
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
          loader={imageLoader}
          src={src}
          alt={alt}
          layout='fill'
          objectFit='cover'
          objectPosition={'53% 50%'}
          priority
        />
      </ImageDiv>
    </animated.div>
  );
};

export default memo(SliderImage);
