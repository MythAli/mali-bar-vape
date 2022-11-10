// MAIN IMPORTS
import React, { FC, useEffect, useState, memo } from 'react';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import SliderImage from './SliderImage';
import ComingSoon from './ComingSoon';

// TS TYPES IMPORTS
import { SliderImageProps, AnimationTiming } from '../../../../common/types';

// CSS IMPORTS
import {
  fadedIn,
  fadedOut,
  fadeIn,
  fadeOut,
} from '../../../../../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const NUMBER_OF_IMAGES = 9;
const IMAGE_ANIMATION_TIMING: AnimationTiming = { enter: 1000, exit: 1000 };

const images: SliderImageProps[] = [];

for (let i = 1; i <= NUMBER_OF_IMAGES; i++) {
  const image = {
    src: `homePage/${i}.jpg`,
    alt: 'Store Picture',
    position: '',
  };
  images.push(image);
}

images[0].position = '73% 30%';
images[1].position = '37% 55%';
images[2].position = '56% 50%';
images[3].position = '70% 57%';
images[4].position = '57% 60%';
images[5].position = '40% 50%';
images[6].position = '50% 45%';
images[7].position = '35% 30%';
images[8].position = '77% 60%';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  position: relative;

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
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const [imageID, setImageID] = useState(1);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setImageID(imageID => (imageID < NUMBER_OF_IMAGES ? imageID + 1 : 1));
    }, 5000);

    return () => clearInterval(slideInterval);
  }, []);

  return (
    <Wrapper>
      {images.map((image, i) => (
        <SliderImage
          img={image}
          key={i}
          index={i + 1}
          showImage={imageID === i + 1}
          imageAnimationTiming={IMAGE_ANIMATION_TIMING}
        />
      ))}
    </Wrapper>
  );
};

export default memo(Main);
