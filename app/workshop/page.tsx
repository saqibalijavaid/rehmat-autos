import JsonLd from "@/components/JsonLd";
import WorkshopPageBody from "@/components/pages/WorkshopPageBody";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Workshop — Engine Swaps, Mechanical & Electrical, Lahore",
  description:
    "On-site mechanic and electrician in Bilal Ganj, Lahore. Engine assembly swaps in two packages, at our workshop or yours. Suspension and electrical work. Book on WhatsApp.",
  path: "/workshop",
  keywords: ["engine swap Lahore", "auto electrician Bilal Ganj", "car mechanic Bilal Ganj Lahore"],
});

export default function WorkshopPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workshop", path: "/workshop" },
        ])}
      />
      <WorkshopPageBody />
    </>
  );
}
