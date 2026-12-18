import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Policies from "@/views/Policies";

export const metadata = pageMetadata({
  title: "Delivery, Returns and Privacy",
  description:
    "Read Casper delivery, return, privacy, and terms for orders in Pakistan. Karachi office in Gulshan-e-Iqbal Block 3, near Patel Hospital.",
  path: "/policies",
});

export default function PoliciesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Policies", path: "/policies" },
        ])}
      />
      <Policies />
    </>
  );
}
