// Main Imports
import { FC, memo } from 'react';
import styled from 'styled-components';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  width: 100%;
  height: clamp(10rem, 30vw, 18rem);
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 50%;
  top: 10rem;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.5);

  h1 {
    font-family: 'East Sea Dokdo', cursive;
    font-size: clamp(7.3rem, 28vw, 20rem);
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

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  return (
    <Wrapper>
      <h1>Coming Soon</h1>
    </Wrapper>
  );
};

export default memo(Main);
