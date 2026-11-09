import JsonLd from "@/components/JsonLd";
import AboutPageBody from "@/components/pages/AboutPageBody";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About — Japanese Used Parts Dealer in Bilal Ganj, Lahore",
  description:
    "Rehmat Autos deals in genuine Japanese used parts in Bilal Ganj, Lahore — engines, suspension, mechanical and electrical, with a mechanic and electrician on-site.",
  path: "/about",
  keywords: ["Bilal Ganj auto parts", "Japanese used parts dealer Lahore"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutPageBody />
    </>
  );
}
