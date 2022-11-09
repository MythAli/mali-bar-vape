// MAIN IMPORTS
import styled from 'styled-components';

// MAIN STYLED COMPONENT
const Main = styled.button`
  padding: 1rem;
  background-color: var(--main-black);
  color: var(--main-white);
  border: none;
  outline: none;
  border-radius: 2%;
  transition: background-color 100ms ease-in;
  cursor: pointer;

  &:hover {
    background-color: var(--main-hover);
  }
`;

export default Main;
