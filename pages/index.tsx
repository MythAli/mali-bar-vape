import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';

import HomePage from '../src/app/components/HomePage';

const HomeStyle = styled.div``;

const Home: NextPage = () => {
  return (
    <HomeStyle>
      <HomePage />
    </HomeStyle>
  );
};

export default Home;
