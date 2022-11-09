// MAIN IMPORTS
import styled from 'styled-components';

// GLOBAL VARS IMPORST
import {
  HEADERS_TOTAL_HEIGHT,
  HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000,
  HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320,
} from '../../Layout/Header';

import { FOOTER_MIN_HEIGHT } from '../../Layout/Footer';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const ABOUT_PRODUCTS_HEIGHT = 8;

// MAIN STYLED COMPONENT
const Main = styled.div`
  padding-top: ${`${ABOUT_PRODUCTS_HEIGHT}rem`};
  min-height: ${`calc(100vh - ${HEADERS_TOTAL_HEIGHT + FOOTER_MIN_HEIGHT}rem)`};

  @media (max-width: 320px) {
    min-height: ${`calc(100vh - ${
      HEADERS_TOTAL_HEIGHT_MEDIA_MAX_320 + FOOTER_MIN_HEIGHT
    }rem)`};
  }
  @media (min-width: 1000px) {
    min-height: ${`calc(100vh - ${
      HEADERS_TOTAL_HEIGHT_MEDIA_MIN_1000 + FOOTER_MIN_HEIGHT
    }rem)`};
  }
`;

export default Main;
