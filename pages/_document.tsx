import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Meta tag to prevent all web crawlers from indexing the page */}
        <meta name="robots" content="noindex" />

        {/* Meta tag to prevent only Google web crawlers from indexing the page */}
        <meta name="googlebot" content="noindex" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
