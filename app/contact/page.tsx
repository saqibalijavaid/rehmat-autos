import JsonLd from "@/components/JsonLd";
import ContactPageBody from "@/components/pages/ContactPageBody";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact — Rehmat Autos, Bilal Ganj, Lahore",
  description:
    "Call 0324-0478300 or 0322-4672565, or message on WhatsApp any time. Shop #2, Hussain Center, Haji Kaka Plaza, Shah Jahan Road, Bilal Ganj, Lahore. Visits by appointment.",
  path: "/contact",
  keywords: ["Rehmat Autos contact", "auto parts shop Bilal Ganj Lahore phone"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactPageBody />
    </>
  );
}
