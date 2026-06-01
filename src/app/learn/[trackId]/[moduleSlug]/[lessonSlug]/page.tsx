import { notFound } from "next/navigation";

import { LessonPageView } from "@/components/lesson-page-view";
import { getLessonPageContent, learningItems } from "@/lib/lesson-content";

export function generateStaticParams() {
  return learningItems
    .filter((item) => item.kind !== "module")
    .map((item) => ({
      trackId: item.trackId,
      moduleSlug: item.moduleSlug,
      lessonSlug: item.slug,
    }));
}

export default async function NestedLessonPage({
  params,
}: {
  params: Promise<{ trackId: string; moduleSlug: string; lessonSlug: string }>;
}) {
  const { trackId, moduleSlug, lessonSlug } = await params;
  const content = getLessonPageContent(trackId, lessonSlug, moduleSlug);

  if (!content) {
    notFound();
  }

  return <LessonPageView content={content} />;
}
