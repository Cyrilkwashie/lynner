import { redirect } from "next/navigation";

type LegacyCollectionPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function LegacyCollectionPage({
  params,
}: LegacyCollectionPageProps) {
  const { slug } = await params;
  redirect(`/works/${slug}`);
}
