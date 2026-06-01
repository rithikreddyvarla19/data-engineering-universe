import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AiTutorPage } from "@/components/ai-tutor-page";
import { Badge } from "@/components/ui/badge";

export default async function AiTutorRoute({
  searchParams,
}: {
  searchParams: Promise<{ question?: string }>;
}) {
  const { question } = await searchParams;

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/learn" className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm hover:bg-muted">
            <ArrowLeft className="size-4" />
            Learn
          </Link>
          <Badge>Adaptive tutor</Badge>
        </div>
        <header>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">AI Tutor</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
            Ask for beginner explanations, examples, labs, quizzes, projects, and interview prep.
          </p>
        </header>
        <AiTutorPage initialQuestion={question} />
      </div>
    </main>
  );
}
