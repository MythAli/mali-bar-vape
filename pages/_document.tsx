// MAIN IMPORTS
import 'regenerator-runtime/runtime';
import Document, {
  Html,
  Head,
  Main,
  NextScript,
  DocumentContext,
  DocumentInitialProps,
} from 'next/document';
import { ServerStyleSheet } from 'styled-components';

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN EXPORT
  +++++++++++++++++++++++++++++++++++++++++++ */
export default class MyDocument extends Document {
  render() {
    return (
      <Html lang='en'>
        <Head>
          {/* +++++++++++++++++++++++++++++++++++++++++++
            FONTS
            +++++++++++++++++++++++++++++++++++++++++++ */}
          <link rel='preconnect' href='https://fonts.googleapis.com' />
          <link
            rel='preconnect'
            href='https://fonts.gstatic.com'
            crossOrigin='true'
          />
          <link
            href='https://fonts.googleapis.com/css2?family=Didact+Gothic&family=East+Sea+Dokdo&family=Libre+Baskerville&display=swap'
            rel='stylesheet'
          />
        </Head>
        <body>
          <div id='overlays'></div> {/* For using react portal */}
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }

  static async getInitialProps(
    ctx: DocumentContext,
  ): Promise<DocumentInitialProps> {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: App => props => sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheet.seal();
    }
  }
}
