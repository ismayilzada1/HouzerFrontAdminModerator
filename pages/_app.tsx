import "leaflet/dist/leaflet.css";
import { AppProps } from "next/app";
import { DefaultSeo } from "next-seo";
import dynamic from "next/dynamic";
import Theme from "theme";

const SiteLayout = dynamic(() => import("../components/layout"), {
  ssr: false,
});

function MyApp({ Component, pageProps }: AppProps) {
  const Layout = (Component as any).Layout || SiteLayout;

  return (
    <Theme>
      <DefaultSeo
        titleTemplate="%s | Houzer"
        defaultTitle="Houzer"
        description="Chakra UI Template"
        canonical="https://anubra266.tk/"
        openGraph={{
          url: "https://anubra266.tk/",
          site_name: "Houzer",
          title: "Houzer",
          description: "Chakra UI Template",
          type: "website",
          locale: "en_IE",
          images: [
            {
              url: "/og-image-01.jpg",
              width: 800,
              height: 600,
              alt: "Og Image Alt",
            },
          ],
        }}
        additionalLinkTags={[
          {
            rel: "icon",
            href: "/logo_houzer_white.png",
          },
          {
            rel: "apple-touch-icon",
            href: "/logo_houzer_white.png",
            sizes: "76x76",
          },
        ]}
        twitter={{
          handle: "@anubra266",
          site: "@anubra266",
          cardType: "summary_large_image",
        }}
      />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Theme>
  );
}

export default MyApp;
