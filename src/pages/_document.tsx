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
          {page.styles.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <link rel="stylesheet" href="/assets/next-shell.css" />
        </Head>
        <body className={page.bodyClass}>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
