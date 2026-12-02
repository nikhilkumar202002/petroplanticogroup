import PageHeader from "../components/shared/PageHeader";
import { ArrowButton } from "../components/common/ui";
import { usePageMeta } from "../hooks";

export default function NotFoundPage() {
  usePageMeta("Page not found");
  return (
    <PageHeader eyebrow="404" title="This page doesn't exist." intro="The link may be broken or the page may have moved." crumbs={[{ label: "Not found" }]}>
      <div className="flex flex-wrap gap-3">
        <ArrowButton to="/">Back to home</ArrowButton>
        <ArrowButton to="/contact" variant="ghost">Contact us</ArrowButton>
      </div>
    </PageHeader>
  );
}
