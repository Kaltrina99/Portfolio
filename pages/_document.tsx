import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <title>Kaltrina Aliu | Full-Stack Software Developer</title>
          <meta
            name="description"
            content="Kaltrina Aliu is a full-stack software developer working with React, .NET, and modern web applications."
          />
          <meta name="theme-color" content="#f8fafc" />
        </Head>
        <body className="min-h-screen antialiased">
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
