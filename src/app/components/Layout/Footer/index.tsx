// MAIN IMPORTS
import React, { FC, memo } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../../utils/imageLoaders';
import { GrFacebookOption } from 'react-icons/gr';
import { IoLogoInstagram } from 'react-icons/io';

// STATIC DATA IMPORTS
const {
  category: { path: categoryPath },
  data,
} = socailMediaLinks;
import { socailMediaLinks } from '../../../../static';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
export const FOOTER_MIN_HEIGHT = 15;

const icons = [
  <GrFacebookOption className='fb' />,
  <IoLogoInstagram className='in' />,
];

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  min-height: ${`${FOOTER_MIN_HEIGHT}rem`};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 4rem;
  padding-bottom: 4rem;
  background-color: var(--main-black);
  color: var(--main-white);

  .copyright,
  .warning {
    font-size: 1.8rem;
    font-weight: 200;
    text-align: center;
    padding: 2rem;
  }

  .copyright {
    width: 80%;
    border-bottom: 0.1px solid var(--main-white);

    span {
      font-size: 3rem;
      font-family: 'East Sea Dokdo', cursive;
      width: fit-content;
      background: -webkit-linear-gradient(
        0deg,
        rgb(160, 79, 229),
        rgb(238, 70, 108),
        rgb(254, 151, 59)
      );
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .icons-div {
    width: 80%;
    border-bottom: 0.1px solid var(--main-white);
    margin-bottom: 2rem;

    .icons-title {
      font-size: 1.8rem;
      font-weight: 200;
      text-align: center;
      margin-bottom: 2rem;
    }

    .icons {
      width: 100%;
      display: flex;
      justify-content: center;
      margin-bottom: 3rem;

      .fb {
        margin-right: 1rem;
      }

      .in {
        margin-left: 1rem;
      }

      svg {
        cursor: pointer;
        font-size: 4.5rem;
        color: var(--main-black);
        background-color: var(--main-white);
        border-radius: 50%;
        padding: 1rem;
        /* margin-right: 1.5rem; */

        &:hover {
          background: -webkit-linear-gradient(
            -15deg,
            rgb(160, 79, 229),
            rgb(238, 70, 108),
            rgb(254, 151, 59)
          );
          transition: all 0.2s ease-out;
        }
      }
    }
  }

  @media (min-width: 600px) {
    align-items: start;

    .copyright,
    .warning {
      text-align: start;
      padding: 2rem 0;
      margin-left: clamp(2rem, 7vw, 10rem);
    }

    .copyright {
      width: 100%;
      border-bottom: none;
      padding-bottom: 1rem;
    }

    .icons-div {
      width: 55rem;
      margin-left: clamp(2rem, 7vw, 10rem);

      .icons-title {
        text-align: start;
      }

      .icons {
        justify-content: start;
      }
    }
  }
`;

const Logo = styled.div`
  --asp-ratio: 490 / 547;

  position: relative;
  aspect-ratio: var(--asp-ratio);
  width: 6rem;
  height: calc(6rem / (var(--asp-ratio)));
  // For browsers that don't support aspect ratio

  @media (min-width: 600px) {
    margin-left: clamp(2rem, 7vw, 10rem);
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  return (
    <Wrapper>
      <div className='icons-div'>
        <p className='icons-title'>FOLLOW US</p>
        <div className='icons'>
          {data.map(({ path }, i) => (
            <Link href={`${categoryPath}/${path}`} key={i} passHref>
              <a target='_blank' rel='noreferrer'>
                {icons[i]}
              </a>
            </Link>
          ))}
        </div>
      </div>
      <Logo>
        <Image
          loader={imageLoader}
          src='logo/main-white.png'
          alt='Logo'
          layout='fill'
          sizes='6rem'
        />
      </Logo>
      <p className='copyright'>
        Copyright © 2022 <span>MALIBAR</span>. All rights reserved.
      </p>
      <p className='warning'>
        California Proposition 65 Warning: This product contains chemicals known
        to the state of California to cause cancer and birth defects or other
        reproductive harm.
      </p>
    </Wrapper>
  );
};

export default memo(Main);
