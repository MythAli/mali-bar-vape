// MAIN IMPORTS
import { useState, useEffect, useRef, Fragment } from 'react';
import 'regenerator-runtime/runtime';
import { AppProps } from 'next/app';
import Head from 'next/head';
import { CSSTransition } from 'react-transition-group';
import { ThemeProvider } from 'styled-components';
import { useSelector } from 'react-redux';
import { CookiesProvider } from 'react-cookie';
import { useCookies } from 'react-cookie';

// REDUX STORE, SELECTORS, REDUCERS
import { wrapper } from '../src/store';
import { selectSliderState } from '../src/store/sliderSlice';

// FC IMPORTS
import AgeVerification from '../src/app/components/AgeVerification';
import Header from '../src/app/components/Layout/Header';
import Footer from '../src/app/components/Layout/Footer';

// CSS IMPORTS
import GlobalLayout from '../public/styles/globalLayout';
import { animationTimingTop } from '../public/styles/keyframes';

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const MyApp = ({ Component, pageProps }: AppProps) => {
  const sliderState = useSelector(selectSliderState);

  const [verified, setVerified] = useState(true);
  const [cookies, setCookie] = useCookies(['date']);

  const transitionRef = useRef(null); /* To get rid of the DomMode error */
  const transitionRef2 = useRef(null);

  const verify = () => {
    setVerified(() => true);
    // window.localStorage.setItem('date', new Date().toString());
    setCookie('date', new Date().toString(), { path: '/' });
  };

  const theme = {
    dp: sliderState,
  };

  useEffect(() => {
    const verificationDateStr = window.localStorage.getItem('date');
    let verificationDate;
    if (verificationDateStr) {
      verificationDate = new Date(verificationDateStr);
      if (+new Date() - +verificationDate > 86400000) {
        /* 86400000 = 24hrs */
        setTimeout(() => setVerified(() => false), 100);
      } else {
        return;
      }
    } else {
      return;
    }
  });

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
      <CookiesProvider>
        <ThemeProvider theme={theme}>
          <GlobalLayout>
            <CSSTransition
              in={!verified}
              timeout={animationTimingTop}
              mountOnEnter
              unmountOnExit
              classNames={{
                enterActive: 'age-verification-open',
                exitActive: 'age-verification-close',
              }}
              nodeRef={transitionRef}
            >
              <div className='transition-wrapper' ref={transitionRef}>
                <AgeVerification onAcceptingVerification={verify} />
              </div>
            </CSSTransition>
            <CSSTransition
              in={!verified}
              timeout={animationTimingTop}
              mountOnEnter
              unmountOnExit
              classNames={{
                enterActive: 'cover-open',
                exitActive: 'cover-close',
              }}
              nodeRef={transitionRef2}
            >
              <div className='transition-cover-wrapper' ref={transitionRef2} />
            </CSSTransition>
            <Header />
            <Component {...pageProps} />
            <Footer />
          </GlobalLayout>
        </ThemeProvider>
      </CookiesProvider>
    </Fragment>
  );
};

export default wrapper.withRedux(MyApp);
