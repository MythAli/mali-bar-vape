// MAIN IMPORTS
import 'regenerator-runtime/runtime';
import { Fragment } from 'react';
import { AppProps } from 'next/app';
import Head from 'next/head';
import { ThemeProvider } from 'styled-components';
import { useSelector } from 'react-redux';

// REDUX STORE, SELECTORS, REDUCERS
import { wrapper } from '../src/store';
import { selectSliderState } from '../src/store/sliderSlice';

// FUNCTION COMPONENTS IMPORTS
import AgeVerification from '../src/app/components/General/AgeVerification';
import Header from '../src/app/components/Layout/Header';
import Footer from '../src/app/components/Layout/Footer';

// CSS IMPORTS
import GlobalLayout from '../public/styles/globalLayout';

// CUSTOM HOOKS IMPORTS
import useVerified from '../src/app/customHooks/useVerified';

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const MyApp = ({ Component, pageProps }: AppProps) => {
  const [verified, verify, deny] = useVerified();
  const sliderState = useSelector(selectSliderState);

  const theme = {
    dp: sliderState,
  };

  return (
    <Fragment>
      <Head>
        <meta charSet='UTF-8' />
        <meta name='author' content='Ali Dalloul' />
        <meta name='keywords' content='HTML, CSS, JavaScript' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta name='description' content='Mali Bar WebPage' />
        <title>Mali Bar</title>
      </Head>
      <ThemeProvider theme={theme}>
        <GlobalLayout>
          <AgeVerification verified={verified} verify={verify} deny={deny} />
          <Header />
          <Component {...pageProps} />
          <Footer />
        </GlobalLayout>
      </ThemeProvider>
    </Fragment>
  );
};

export default wrapper.withRedux(MyApp);
