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
const imageAnimationTiming: AnimationTiming = { enter: 1000, exit: 1000 };

const images: SliderImageProps[] = [];

for (let i = 1; i <= 12; i++) {
  const image = {
    src: `homePage/${i}.jpeg`,
    alt: 'Store Picture',
    position: '',
  };
  images.push(image);
}

images[0].position = '33% 24%';
images[1].position = '31% 30%';
images[2].position = '52% 30%';
images[3].position = '74% 50%';
images[4].position = '74% 50%';
images[5].position = '50% 45%';
images[6].position = '40% 53%';
images[7].position = '35% 35%';
images[8].position = '40% 50%';
images[9].position = '23% 50%';
images[10].position = '77% 50%';
images[11].position = '47% 37%';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  position: relative;

  .image-fade-in {
    animation: ${fadeIn} ${`${imageAnimationTiming.enter}ms`} ease-out forwards;
  }

  .image-faded-in {
    ${fadedIn}
  }

  .image-fade-out {
    animation: ${fadeOut} ${`${imageAnimationTiming.exit}ms`} ease-in forwards;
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
      setImageID(imageID => (imageID < 12 ? imageID + 1 : 1));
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
          imageAnimationTiming={imageAnimationTiming}
        />
      ))}
      <ComingSoon />
    </Wrapper>
  );
};

export default memo(Main);
