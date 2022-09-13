import 'regenerator-runtime/runtime';
import { Fragment } from 'react';
import { AppProps } from 'next/app';
import Head from 'next/head';

import Header from '../src/app/components/Layout/Header';
import Footer from '../src/app/components/Layout/Footer';

import GlobalLayout from '../public/styles/globalLayout';

const MyApp = ({ Component, pageProps }: AppProps) => {
  return (
    <Fragment>
      <Head>
        <meta charSet='UTF-8' />
        <meta name='author' content='Ali Dalloul' />
        <meta name='keywords' content='HTML, CSS, JavaScript' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta name='description' content='Mali Bar Vape WebPage' />
        <title>Mali Bar Vape</title>
      </Head>
      <GlobalLayout>
        {/* <Header /> */}
        <Component {...pageProps} />
        {/* <Footer /> */}
      </GlobalLayout>
    </Fragment>
  );
};

export default MyApp;
