// MAIN IMPORTS
import React, { FC } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../utils/imageLoaders';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div``;

const Logo = styled.div`
  position: relative;
  aspect-ratio: 5472 / 3648;
  /* width: clamp(8rem, 25vw, 12rem); */
  width: 100vw;
  cursor: pointer;
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  return (
    <Wrapper>
      <Logo>
        <Image
          loader={imageLoader}
          src='homePage/1.jpg'
          alt='Shop Image'
          layout='fill'
          sizes='8rem'
        />
      </Logo>
    </Wrapper>
  );
};

export default Main;
