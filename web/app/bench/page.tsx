import type { Metadata } from "next";
import BenchHubPage from "../../client/src/pages/bench";
import { brand } from "../../client/src/lib/brand";

export const metadata: Metadata = {
  title: "The Bench | Our vetted partner network | bmkrs",
  description:
    "The bmkrs Bench: our vetted partner network of senior designers, engineers, AI builders and growth specialists. Hire from the Bench or apply to join.",
  alternates: {
    canonical: `${brand.url}/bench`,
  },
  openGraph: {
    title: "The Bench | Our vetted partner network | bmkrs",
    description:
      "Senior specialists vetted and reference-checked by bmkrs. Hire from the Bench or apply to join.",
    url: `${brand.url}/bench`,
  },
};

export default function Page() {
  return <BenchHubPage />;
}
