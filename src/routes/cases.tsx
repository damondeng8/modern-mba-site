import { createFileRoute } from "@tanstack/react-router";
import { CatalogBlock } from "@/components/catalog-block";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/cases")({
  component: CasesPage,
  head: () => ({
    meta: [
      { title: "Case studies · Modern MBA" },
      {
        name: "description",
        content:
          "Long-form case studies of industries, down to the financials. Filter by type.",
      },
    ],
  }),
});

function CasesPage() {
  return (
    <main>
      <div className="page-top" />
      <CatalogBlock initial="all" />
      <SiteFooter />
    </main>
  );
}
