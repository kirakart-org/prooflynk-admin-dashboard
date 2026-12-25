import { PageMeta } from "@/components/shared/page-meta";
import Error404 from "./index";

export default function Error404Page() {
  return (
    <div>
      <PageMeta
        title="Page not found | Prooflynk Super Admin"
        description="The requested Prooflynk Super Admin page could not be found."
      />
      <Error404 />
    </div>
  );
}
