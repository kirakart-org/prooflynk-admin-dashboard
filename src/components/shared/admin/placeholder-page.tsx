import { PageMeta } from "@/components/shared/page-meta";
import PageToolbar from "./page-toolbar";

type PlaceholderPageProps = {
  title: string;
  description: string;
};

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <>
      <PageMeta
        title={`${title} | Prooflynk Super Admin`}
        description={description}
      />
      <PageToolbar title={title} description={description} />
      <div className="rounded-2xl border border-dashed border-[#253247] bg-[#151F30] px-6 py-12">
        <p className="text-sm font-medium tracking-wide text-[#8B5CF6] uppercase">
          Integration-ready placeholder
        </p>
        <h2 className="mt-3 text-xl font-semibold text-slate-50">
          No admin API is available for this workflow yet
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          This screen is reserved for a future Prooflynk admin endpoint. No
          sample metrics or mock records are shown, so the dashboard stays
          aligned with the live backend contract.
        </p>
      </div>
    </>
  );
}
