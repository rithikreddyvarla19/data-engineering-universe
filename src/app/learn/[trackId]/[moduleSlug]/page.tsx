import { notFound } from "next/navigation";

import { LessonPageView } from "@/components/lesson-page-view";
import { getLessonPageContent, learningItems } from "@/lib/lesson-content";

export function generateStaticParams() {
  const seen = new Set<string>();

  return learningItems
    .map((item) => ({
      trackId: item.trackId,
      moduleSlug: item.slug,
    }))
    .filter((params) => {
      const key = `${params.trackId}/${params.moduleSlug}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export default async function ModuleOrLegacyLessonPage({
  params,
}: {
  params: Promise<{ trackId: string; moduleSlug: string }>;
}) {
  const { trackId, moduleSlug } = await params;
  const content = getLessonPageContent(trackId, moduleSlug);

  if (!content) {
    notFound();
  }

  return <LessonPageView content={content} />;
}
