// MAIN IMPORTS
import React, { FC } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../../utils/imageLoaders';

// FUNCTION COMPONENTS IMPORTS
import { HamburgerIconDefault as HamburgerIcon } from './UI';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */

// COMPONENTS
const Wrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  width: 100%;
  font-weight: 800;
  padding: 1rem;
  color: var(--nav-2-text-color);
  background-color: var(--nav-2-bg-color);

  .hamburger-icon {
    margin-left: auto;
    margin-right: 1rem;
    /* @media (min-width: 901px) {
      display: none;
    } */
  }
`;

const LogoDiv = styled.div`
  position: relative;
  margin-left: 1.5rem;
  aspect-ratio: 145 / 93;
  width: clamp(4rem, 25vw, 12rem);
  cursor: pointer;
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{
  className: string;
  showMenu: boolean;
  onToggleClick: () => void;
}> = ({ className, showMenu, onToggleClick }) => {
  return (
    <Wrapper className={className}>
      <LogoDiv>
        <Image
          loader={imageLoader}
          src='logo/main.png'
          alt='Logo'
          layout='fill'
          sizes='25vw'
        />
      </LogoDiv>
      <HamburgerIcon
        className='hamburger-icon'
        showMenu={showMenu}
        onClick={onToggleClick}
      />
    </Wrapper>
  );
};

export default Main;
