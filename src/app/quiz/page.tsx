import Link from "next/link";
import { ArrowLeft, HelpCircle, ListChecks } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { featuredQuizItems, getLessonPageContent } from "@/lib/lesson-content";

export default function QuizPage() {
  const quizzes = featuredQuizItems.map((item) => ({
    item,
    content: getLessonPageContent(item.trackId, item.slug, item.moduleSlug),
  }));

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/learn" className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm hover:bg-muted">
            <ArrowLeft className="size-4" />
            Learn
          </Link>
          <Badge>{quizzes.length} seeded quizzes</Badge>
        </div>

        <header>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">Quiz Library</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
            Practice sets linked to the full lesson pages.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {quizzes.map(({ item, content }) => (
            <Link key={item.route} href={item.route}>
              <Card className="h-full transition hover:border-primary/50 hover:bg-muted/30">
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <HelpCircle className="size-5 shrink-0 text-primary" />
                  </div>
                  <CardDescription>{item.trackTitle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge>{item.moduleTitle}</Badge>
                    <Badge variant="secondary">{content?.quiz.length ?? 3} questions</Badge>
                    <Badge variant="outline">{item.level}</Badge>
                  </div>
                  <p className="text-sm leading-6 text-muted-foreground">{content?.quiz[0]?.question ?? item.summary}</p>
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <ListChecks className="size-4" />
                    Open lesson quiz
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
