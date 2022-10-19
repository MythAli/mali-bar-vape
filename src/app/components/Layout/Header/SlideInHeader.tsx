// MAIN IMPORTS
import { FC, memo } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { IoIosArrowDown } from 'react-icons/io';
import { useDispatch } from 'react-redux';

// SLIDER STATE REDUCER
import { setSliderState } from '../../../../store/sliderSlice';

// STATIC DATA IMPORTS
import { menuItems } from '../../../../static';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */

const { data: menuItemsData } = menuItems;

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS

const List = styled.div`
  flex-direction: column;
  text-align: left;
  background-color: var(--main-white);
  padding: 1rem 1rem 0 1rem;

  .item-title {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    font-size: 1.6rem;
    padding: 1.2rem 0;
    cursor: pointer;
  }

  .item-title .icon {
    margin-left: 1rem;
  }

  .item-title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0rem;
    height: 0.5rem;
    background-color: var(--main-lblue, green);
    transition: width 300ms ease-out;
  }

  .item-title:hover:after {
    width: 2rem;
  }

  .menu-dropdown {
    @media (pointer: fine) {
      height: 0;
      overflow: hidden;
      transition: height 600ms ease;
    }
    .item-sub-title {
      font-size: 1.4rem;
      display: block;
      padding: 0.9rem 2rem;
      cursor: pointer;

      &:hover {
        background-color: var(--main-lblue);
      }
    }
  }
`;

const DropDownItem = styled.div.attrs<{ count: number }>(({ count }) => {
  return {
    count,
  };
})<{ count: number }>`
  @media (hover: hover) and (pointer: fine) {
    .item-title:hover + .menu-dropdown,
    .menu-dropdown:hover {
      height: ${({ count }) => `${3.6 * count + 1.8}rem`};
      // 1.6 for spacing the bottom
    }
  }

  @media not (poiner: fine) {
    .menu-dropdown {
      height: ${({ count }) => `${3.6 * count + 1.8}rem`};
      // 1.6 for spacing the bottom
    }
  }

  &:hover {
    .item-title::after {
      width: 2rem;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const dispatch = useDispatch();

  const closeMenuHandler = (): void => {
    dispatch(setSliderState(false));
  };

  return (
    <List>
      {menuItemsData.map((item, i) => {
        const { label, path } = item;
        const dropDown = item.hasOwnProperty('children');
        const length = item.children ? item.children.length : 0;
        return dropDown ? (
          <DropDownItem count={length} key={i}>
            <p className='item-title'>
              <span>{label}</span>
              <IoIosArrowDown className='icon' />
            </p>
            <div className='menu-dropdown'>
              {item.children?.map(({ label, path }, i) => (
                <Link href={`/${path}`} key={i} passHref>
                  <a className='item-sub-title' onClick={closeMenuHandler}>
                    {label}
                  </a>
                </Link>
              ))}
            </div>
          </DropDownItem>
        ) : (
          <Link href={`/${path}`} key={i} passHref>
            <a className='item-title' onClick={closeMenuHandler}>
              {label}
            </a>
          </Link>
        );
      })}
    </List>
  );
};

export default memo(Main);
