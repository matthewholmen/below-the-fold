import { notFound } from "next/navigation";
import Dispatch from "@/components/Dispatch";
import { getAllDispatches, getDispatchBySlug } from "@/lib/dispatches";

export function generateStaticParams() {
  return getAllDispatches().map((d) => ({ slug: d.slug }));
}

type Params = { slug: string };

export default async function DispatchPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const dispatch = getDispatchBySlug(slug);
  if (!dispatch) notFound();
  return <Dispatch dispatch={dispatch} />;
}
