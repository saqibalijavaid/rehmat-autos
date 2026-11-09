import JsonLd from "@/components/JsonLd";
import PartsPageBody from "@/components/pages/PartsPageBody";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Parts Catalogue — Japanese Used Engine, Suspension & Electrical Parts",
  description:
    "Browse genuine Japanese used parts for Honda, Toyota, Suzuki, Daihatsu and Nissan — engine assemblies, suspension, ignition, sensors, steering and more. Bilal Ganj, Lahore. Prices on WhatsApp.",
  path: "/parts",
  keywords: [
    "used Japanese auto parts Lahore",
    "Bilal Ganj auto parts",
    "Honda City suspension parts",
    "Daihatsu Mira engine",
  ],
});

export default function PartsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Parts", path: "/parts" },
        ])}
      />
      <PartsPageBody />
    </>
  );
}
