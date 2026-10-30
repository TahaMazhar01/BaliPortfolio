import Document, {
  Html,
  Head,
  Main,
  NextScript,
  DocumentContext,
  DocumentInitialProps,
} from "next/document";
import pages from "@/data/pages.json";
type PageKey = keyof typeof pages;
export default class PortfolioDocument extends Document<
  DocumentInitialProps & { pageKey: PageKey }
> {
  static async getInitialProps(ctx: DocumentContext) {
    const props = await Document.getInitialProps(ctx);
    const key = (
      ctx.pathname === "/" ? "index" : ctx.pathname.slice(1)
    ) as PageKey;
    return { ...props, pageKey: key in pages ? key : "index" };
  }
  render() {
    const page = pages[this.props.pageKey];
    return (
      <Html lang="en">
        <Head>
          <link rel="icon" href="/assets/logo.webp" />
          <link rel="preload" href="/assets/fonts/kimi-type-2.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
          <link rel="preload" href="/assets/fonts/kimi-type-5.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
          {page.scripts.slice(0, 9).map(src => <link key={src} rel="preload" href={src} as="script" />)}
          {this.props.pageKey === 'index' && <link rel="preload" href="/assets/bali-mascot.webp" as="image" />}
          {page.styles.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <link rel="stylesheet" href="/assets/next-shell.css" />
        </Head>
        <body className={`${page.bodyClass} has-page-stack`}>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
