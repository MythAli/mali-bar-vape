// MAIN IMPORTS
import { FC, memo } from 'react';
import styled, { css } from 'styled-components';

/* +++++++++++++++++++++++++++++++++++++++++++
  HAMBURGER ICON
  +++++++++++++++++++++++++++++++++++++++++++ */
// STYLED COMPONENTS
const HamburgerIconStyle = styled.div.attrs<{
  size: number;
  showMenu: boolean;
}>(({ size, showMenu }) => {
  return {
    size,
    showMenu,
  };
})<{
  size: number;
  showMenu: boolean;
}>`
  --asp-ratio: 22 / 20;
  --icon-height: ${({ size }) => `${size}rem`};

  position: relative;
  aspect-ratio: var(--asp-ratio);
  height: var(--icon-height);
  width: calc((var(--icon-height)) * (var(--asp-ratio)));
  // Width above is for browsers that don't support aspect ratio
  cursor: pointer;

  .bar1,
  .bar2,
  .bar3 {
    --half-ih: calc(var(--icon-height) / 2);
    --half-ih-n: calc(-1 * var(--icon-height) / 2);

    background-color: var(--main-black);
    height: 10%;
    width: 100%;
    border-radius: 0.125rem;
    position: absolute;
    left: 0;
    transition: all 0.25s ease-in-out;
  }

  .bar2 {
    top: 0;
    bottom: 0;
    margin: auto;
  }

  .bar3 {
    bottom: 0;
  }

  .bar1 {
    ${({ showMenu }) =>
      showMenu &&
      css`
        -webkit-transform: translateY(calc(var(--half-ih) - 50%)) rotate(-45deg);
        transform: translateY(calc(var(--half-ih) - 50%)) rotate(-45deg);
      `}
  }

  .bar2 {
    opacity: ${({ showMenu }) => (showMenu ? 0 : 1)};
  }

  .bar3 {
    ${({ showMenu }) =>
      showMenu &&
      css`
        -webkit-transform: translateY(calc(var(--half-ih-n) + 50%))
          rotate(45deg);
        transform: translateY(calc(var(--half-ih-n) + 50%)) rotate(45deg);
      `}
  }
`;

// FUNCTION COMPONENT
export const HamburgerIconDefault: FC<{
  size?: number;
  className?: string;
  showMenu?: boolean;
  onClick: () => void;
}> = memo(({ size = 2, className, showMenu = true, onClick }) => {
  return (
    <HamburgerIconStyle
      size={size}
      className={className}
      showMenu={showMenu}
      onClick={onClick}
    >
      <span className='bar1'></span>
      <span className='bar2'></span>
      <span className='bar3'></span>
    </HamburgerIconStyle>
  );
});
