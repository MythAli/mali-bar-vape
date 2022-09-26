// MAIN IMPORTS
import React, { FC, memo } from 'react';
import Link from 'next/link';
import styled from 'styled-components';

// STATIC DATA IMPORTS
import { secondaryMenuItems } from '../../../../static';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const { data } = secondaryMenuItems;

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{ hei: number; heiMediaMin1000: number }>(
  ({ hei, heiMediaMin1000 }) => {
    return {
      hei,
      heiMediaMin1000,
    };
  },
)<{ hei: number; heiMediaMin1000: number }>`
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  width: 100%;
  font-size: clamp(1.42rem, 3.5vw, 1.84rem);
  font-weight: 800;
  padding: 1rem;
  color: var(--nav-1-text-color);
  background-color: var(--nav-1-bg-color);
  height: ${({ hei }) => `${hei}rem`};
  max-height: ${({ hei }) => `${hei}rem`};
  z-index: 100;

  .warning {
    text-align: center;
  }

  .nav-items-div {
    margin: 0 auto;

    .nav-item {
      margin: 0 clamp(0.8rem, 4vw, 1.8rem);
      /* text-align: center; */
      border-bottom: 1px solid var(--main-white);
      transition: color 150ms ease-out, border-color 150ms ease-out;
      cursor: pointer;
      z-index: 1;

      :hover {
        color: var(--main-green);
        border-color: var(--main-green);
      }
    }
  }

  @media (min-width: 1000px) {
    flex-direction: row;
    justify-content: space-around;
    height: ${({ heiMediaMin1000 }) => `${heiMediaMin1000}rem`};
    max-height: 6rem;

    .nav-items-div {
      margin: 0;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{ className: string; hei: number; heiMediaMin1000: number }> = ({
  className,
  hei,
  heiMediaMin1000,
}) => {
  return (
    <Wrapper className={className} hei={hei} heiMediaMin1000={heiMediaMin1000}>
      <p className='warning'>
        WARNING: This product contains nicotine. Nicotine is an addictive
        chemical.
      </p>
      <div className='nav-items-div'>
        {data.map(({ label, path }, i) => (
          <Link href={`/${path}`} key={i} passHref>
            <a className='nav-item'>{label}</a>
          </Link>
        ))}
      </div>
    </Wrapper>
  );
};

export default memo(Main);
