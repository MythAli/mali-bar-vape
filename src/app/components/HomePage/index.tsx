// MAIN IMPORTS
import React, { FC, useEffect, useState, memo } from 'react';
import styled from 'styled-components';

// FUNCTION COMPONENTS IMPORTS
import SliderImage from './SliderImage';
import ComingSoon from './ComingSoon';

// TS TYPES IMPORTS
import { SliderImageProps } from '../../../common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  position: relative;
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const [imageID, setImageID] = useState(0);

  const images: SliderImageProps[] = [
    {
      src: `homePage/1.jpg`,
      alt: 'Store Picture',
      showImage: imageID === 0,
    },
    {
      src: `homePage/2.jpg`,
      alt: 'Store Picture',
      showImage: imageID === 1,
    },
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setImageID(imageID => (imageID + 1) % 2);
    }, 5000);

    return () => clearInterval(slideInterval);
  }, []);

  return (
    <Wrapper>
      {images.map((image, i) => (
        <SliderImage img={image} key={i} index={i} />
      ))}
      <ComingSoon />
    </Wrapper>
  );
};

export default memo(Main);
