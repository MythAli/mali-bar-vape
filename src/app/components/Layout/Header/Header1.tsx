// MAIN IMPORTS
import React, { FC, memo } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';

// SLIDER STATE REDUCER
import { setSliderState } from '../../../../store/sliderSlice';

// CSS IMPORTS
import {
  HEADER_1_HEIGHT as HEI,
  HEADER_1_MEDIA_MIN_1000_HEIGHT as HEI_MEDIA_MIN_1000,
} from '.';

// STATIC DATA IMPORTS
import { SECONDARY_MENU_ITEMS } from '../../../../static';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const { data: DATA } = SECONDARY_MENU_ITEMS;

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  width: 100%;
  font-size: clamp(1.42rem, 3.5vw, 1.84rem);
  font-weight: 200;
  padding: 1rem;
  color: var(--main-white);
  background-color: var(--main-black);
  height: ${() => `${HEI}rem`};
  max-height: ${() => `${HEI}rem`};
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

      :hover {
        color: var(--main-hover);
        border-color: var(--main-hover);
      }
    }
  }

  @media (min-width: 1000px) {
    flex-direction: row;
    justify-content: space-around;
    height: ${() => `${HEI_MEDIA_MIN_1000}rem`};
    max-height: 6rem;

    .nav-items-div {
      margin: 0;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{ className: string }> = ({ className }) => {
  const dispatch = useDispatch();

  const closeMenuHandler = (): void => {
    dispatch(setSliderState(false));
  };

  return (
    <Wrapper className={className}>
      <p className='warning'>
        WARNING: This product contains nicotine. Nicotine is an addictive
        chemical.
      </p>
      <div className='nav-items-div'>
        {DATA.map(({ label, path }, i) => (
          <Link href={`/${path}`} key={i} passHref>
            <a className='nav-item' onClick={closeMenuHandler}>
              {label}
            </a>
          </Link>
        ))}
      </div>
    </Wrapper>
  );
};

export default memo(Main);
