// MAIN IMPORTS
import React, { FC, memo } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../../utils/imageLoaders';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 4rem;
  padding-bottom: 4rem;
  background-color: var(--main-black);
  color: var(--main-white);
  /* border-top: 3px double var(--main-black); */

  p {
    font-size: 1.8rem;
    font-weight: 200;
    text-align: center;
    margin: 1rem;
  }

  @media (min-width: 750px) {
    flex-direction: row;
    justify-content: space-around;
  }
`;

const Logo = styled.div`
  --asp-ratio: 490 / 547;

  position: relative;
  aspect-ratio: var(--asp-ratio);
  width: 6rem;
  height: calc(
    6rem / (var(--asp-ratio))
  ); // For browsers that don't support aspect ratio
  margin-bottom: 1rem;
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
          src='logo/main-white.png'
          alt='Logo'
          layout='fill'
          sizes='6rem'
        />
      </Logo>
      <p>Copyright © 2022 MALIBAR. All rights reserved.</p>
    </Wrapper>
  );
};

export default memo(Main);
