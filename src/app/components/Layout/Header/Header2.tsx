// MAIN IMPORTS
import React, { FC, Fragment } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../../utils/imageLoaders';
import { IoIosArrowDown } from 'react-icons/io';

// FUNCTION COMPONENTS IMPORTS
import { HamburgerIconDefault as HamburgerIcon } from './UI';

// STATIC DATA IMPORTS
import { menuItems } from '../../../../static';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */

// COMPONENTS
const Wrapper = styled.div.attrs<{ hei: number }>(({ hei }) => {
  return {
    hei,
  };
})<{ hei: number }>`
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  width: 100%;
  font-weight: 800;
  padding: 1rem;
  color: var(--nav-2-text-color);
  background-color: var(--nav-2-bg-color);
  height: ${({ hei }) => `${hei}rem`};
  max-height: ${({ hei }) => `${hei}rem`};

  .hamburger-icon {
    margin-left: auto;
    margin-right: 1rem;
    @media (min-width: 1000px) {
      display: none;
    }
  }
`;

const Logodiv = styled.div`
  display: flex;
  align-items: center;

  span {
    font-size: 4rem;
    margin-left: 1rem;
    font-family: 'East Sea Dokdo', cursive;
    width: fit-content;
    background: -webkit-linear-gradient(
      180deg,
      var(--main-green, green),
      var(--main-blue, blue),
      var(--main-lblue, cyan),
      var(--main-yellow, yellow),
      var(--main-red, red)
    );
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Logo = styled.div`
  position: relative;
  margin-left: 1.5rem;
  aspect-ratio: 708 / 881;
  /* width: clamp(8rem, 25vw, 12rem); */
  width: 8rem;
  cursor: pointer;
`;

const Menu = styled.div`
  display: none;
  height: 100%;

  @media (min-width: 1000px) {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-left: auto;
    margin-right: 2rem;
  }
`;

const MenuItem = styled.div.attrs<{ count: number }>(({ count }) => {
  return {
    count,
  };
})<{ count: number }>`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
  overflow: none;

  .menu-link,
  .menu-no-link {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 1.4rem;
    position: relative;
  }

  .menu-no-link .icon {
    margin-left: 1rem;
  }

  .menu-dropdown {
    height: 0rem;
    background-color: rgb(245, 245, 245);
    position: absolute;
    top: 5rem;
    left: 0;
    right: 0;
    overflow: hidden;
    transition: height 1000ms ease;
    z-index: 100;

    a {
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 1.4rem;
      padding: 1rem 0;

      &:hover {
        background-color: var(--main-green);
      }
    }
  }

  .menu-no-link::after,
  .menu-link::after {
    content: '';
    position: absolute;
    top: 2rem;
    left: 0;
    width: 0rem;
    height: 0.5rem;
    background-color: var(--main-green, green);
    transition: width 300ms ease-out;
  }

  &:hover {
    overflow: visible;
    .menu-dropdown {
      height: ${({ count }) => `${3.8 * count}rem`};
    }
    .menu-no-link::after,
    .menu-link::after {
      width: 2rem;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */

const { data: menuItemsData } = menuItems;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{
  className: string;
  showMenu: boolean;
  onToggleClick: () => void;
  hei: number
}> = ({ className, showMenu, onToggleClick, hei }) => {
  return (
    <Wrapper className={className} hei={hei}>
      <Link href='/'>
        <Logodiv>
          <Logo>
            <Image
              loader={imageLoader}
              src='logo/main-color.png'
              alt='Logo'
              layout='fill'
              sizes='8rem'
            />
          </Logo>
          <span>Mali Bar</span>
        </Logodiv>
      </Link>
      <Menu>
        {menuItemsData.map((item, i) => {
          const { label, path } = item;
          const dropDown = item.hasOwnProperty('children');
          const length = item.children ? item.children.length : 0;
          return (
            <MenuItem count={length} key={i}>
              {dropDown ? (
                <Fragment>
                  <p className='menu-no-link'>
                    <span>{label}</span>
                    <IoIosArrowDown className='icon' />
                  </p>

                  <div className='menu-dropdown'>
                    {item.children?.map(({ label, path }, i) => (
                      <Link href={`/${path}`} key={i} passHref>
                        <a>{label}</a>
                      </Link>
                    ))}
                  </div>
                </Fragment>
              ) : (
                <Link href={`/${path}`} passHref>
                  <a className='menu-link'>{label}</a>
                </Link>
              )}
            </MenuItem>
          );
        })}
      </Menu>
      <HamburgerIcon
        className='hamburger-icon'
        showMenu={showMenu}
        onClick={onToggleClick}
      />
    </Wrapper>
  );
};

export default Main;
