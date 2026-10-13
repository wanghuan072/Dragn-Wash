/* eslint-disable @next/next/next-script-for-ga */
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";
import SocialShare from "@/components/SocialShare";
import AdSlot from "@/components/ads/AdSlot";
import PageAdvertising from "@/components/ads/PageAdvertising";
import { metadataFor } from "@/seo/metadata";
import { siteName, siteUrl } from "@/config/site";
import "@/style/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  generator: "Next.js",
  ...metadataFor("home", "/"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* 联盟 Popunder 按平台要求放在 head，每次完整文档访问只加载一次。 */}
        <script async src="https://pl31788966.profitableratecpmnetwork.com/55/01/6d/55016d0b4c11c7ad189722dc96440a64.js" />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-EK27YWLDC3"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EK27YWLDC3');`,
          }}
        />
      </head>
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteName, url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/images/logo.png` } },
                { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: siteName, url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en-US" },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <AppHeader />
        {children}
        <PageAdvertising />
        {/* 末位广告固定在全部正文之后、Footer 之前。 */}
        <div className="container"><AdSlot position="last" /></div>
        <SocialShare variant="floating" />
        <AppFooter />
      </body>
    </html>
  );
}
