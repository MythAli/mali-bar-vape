// MAIN IMPORTS
import { FC, memo } from 'react';
import Link from 'next/link';
import styled from 'styled-components';

// STATIC DATA IMPORTS
import { secondaryMenuItems } from '../../../../static';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{ hei: number; heiMedia320: number }>(
  ({ hei, heiMedia320 }) => {
    return {
      hei,
      heiMedia320,
    };
  },
)<{ hei: number; heiMedia320: number }>`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  height: ${({ hei }) => `${hei}rem`};
  /* font-size: clamp(0.9rem, 1.3vw, 1rem); */
  font-size: 2rem;
  padding: 1.5rem;
  color: var(--nav-3-text-color);
  background-color: var(--nav-3-bg-color);

  @media (max-width: 320px) {
    flex-direction: column;
    height: ${({ heiMedia320 }) => `${heiMedia320}rem`};
  }
`;

const NavItem = styled.a`
  margin: 0 2rem;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease-out;
  z-index: 1;

  &:hover {
    transform: scale(1.1);
    color: var(--main-green);
  }

  @media (max-width: 320px) {
    margin: 1rem 0;
    border-bottom: 1px solid black;

    &:hover {
      border-bottom: 1px solid var(--main-green);
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const { data } = secondaryMenuItems;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{ className: string; hei: number; heiMedia320: number }> = ({
  className,
  hei,
  heiMedia320,
}) => {
  return (
    <Wrapper className={className} hei={hei} heiMedia320={heiMedia320}>
      {data.map(({ label, path }, i) => (
        <Link href={`/${path}`} key={i} passHref>
          <NavItem>{label}</NavItem>
        </Link>
      ))}
    </Wrapper>
  );
};

export default memo(Main);
