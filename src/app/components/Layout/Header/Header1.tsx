// MAIN IMPORTS
import React, { FC } from 'react';
import Link from 'next/link';
import styled from 'styled-components';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  width: 100%;
  font-weight: 800;
  padding: 1rem;
  color: var(--nav-1-text-color);
  background-color: var(--nav-1-bg-color);

  .warning {
    margin-right: auto;
    text-align: center;
    font-size: clamp(1.12rem, 1.8vw, 1.44rem);
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{ className: string }> = ({ className }) => {
  return (
    <Wrapper className={className}>
      <h2 className='warning'>
        WARNING: This product contains nicotine. Nicotine is an addictive
        chemical.
      </h2>
    </Wrapper>
  );
};

export default Main;
