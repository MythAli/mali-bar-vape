// MAIN IMPORTS
import React, { FC, memo } from 'react';
import styled from 'styled-components';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div.attrs<{ hei: number }>(({ hei }) => {
  return {
    hei,
  };
})<{ hei: number }>`
  display: flex;
  width: 100%;
  font-weight: 800;
  padding: 1rem;
  color: var(--nav-1-text-color);
  background-color: var(--nav-1-bg-color);
  height: ${({ hei }) => `${hei}rem`};
  max-height: ${({ hei }) => `${hei}rem`};
  z-index: 100;

  .warning {
    margin: auto;
    text-align: center;
    font-size: clamp(1.12rem, 1.8vw, 1.84rem);
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{ className: string; hei: number }> = ({ className, hei }) => {
  return (
    <Wrapper className={className} hei={hei}>
      <h2 className='warning'>
        WARNING: This product contains nicotine. Nicotine is an addictive
        chemical.
      </h2>
    </Wrapper>
  );
};

export default memo(Main);
