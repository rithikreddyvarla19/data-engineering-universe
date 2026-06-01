import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  FlaskConical,
  HelpCircle,
  ListChecks,
  MessageSquare,
  Network,
  PencilLine,
  TriangleAlert,
} from "lucide-react";

import { LessonActions } from "@/components/lesson-actions";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  getCurriculumTree,
  getModuleItems,
  getPreviousNext,
  getTrackModules,
  type LessonPageContent,
} from "@/lib/lesson-content";
import { cn } from "@/lib/utils";

export function LessonPageView({ content }: { content: LessonPageContent }) {
  const { previous, next } = getPreviousNext(content);
  const tree = getCurriculumTree();
  const related = getModuleItems(content.trackId, content.moduleSlug)
    .filter((item) => item.route !== content.route)
    .slice(0, 6);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-[310px_minmax(0,1fr)_260px]">
        <aside className="hidden border-r border-border bg-sidebar/90 lg:block">
          <div className="sticky top-0 h-screen p-4">
            <Link href="/learn" className="flex items-center gap-3 rounded-lg px-2 py-3 hover:bg-muted">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookOpen className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Data Engineering</p>
                <p className="text-xs text-muted-foreground">Full curriculum tree</p>
              </div>
            </Link>
            <Separator className="my-4" />
            <ScrollArea className="h-[calc(100vh-96px)] pr-3">
              <div className="space-y-5">
                {tree.map(({ track }) => {
                  const modules = getTrackModules(track.id);

                  return (
                    <div key={track.id}>
                      <Link
                        href={`/learn/${track.id}`}
                        className="mb-2 block rounded-md px-2 py-2 text-xs font-semibold uppercase text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        {track.title}
                      </Link>
                      <div className="space-y-2">
                        {modules.map((module) => (
                          <div key={`${module.trackId}-${module.moduleSlug}`} className="space-y-1">
                            <Link
                              href={module.route}
                              className={cn(
                                "block rounded-md px-2 py-2 text-sm font-medium hover:bg-muted",
                                content.kind === "module" &&
                                  content.trackId === module.trackId &&
                                  content.moduleSlug === module.moduleSlug &&
                                  "bg-primary/15 text-primary"
                              )}
                            >
                              {module.moduleTitle}
                            </Link>
                            <div className="space-y-1 border-l border-border pl-3">
                              {module.lessons.map((item) => (
                                <Link
                                  key={item.route}
                                  href={item.route}
                                  className={cn(
                                    "block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
                                    item.route === content.route && "bg-primary/15 text-primary"
                                  )}
                                >
                                  {item.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </aside>

        <article className="min-w-0 px-4 py-6 md:px-8 xl:px-12">
          <div className="mx-auto max-w-4xl">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Link
                href="/learn"
                className="inline-flex h-7 items-center gap-2 rounded-md border border-border px-2.5 text-sm hover:bg-muted"
              >
                <ArrowLeft className="size-4" />
                Learn
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-7 items-center rounded-md border border-border px-2.5 text-sm hover:bg-muted"
              >
                Dashboard
              </Link>
              <Badge>{content.trackTitle}</Badge>
              <Badge variant="secondary">{content.moduleTitle}</Badge>
              <Badge variant="outline">{content.estimatedHours}h</Badge>
            </div>

            <header className="mb-8">
              <h1 className="text-3xl font-semibold leading-tight md:text-5xl">{content.title}</h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
                {content.summary}
              </p>
            </header>

            <LessonSection id="beginner" title="Beginner Explanation" icon={<BookOpen className="size-5" />}>
              <p>{content.beginnerExplanation}</p>
            </LessonSection>

            <LessonSection id="details" title="Detailed Explanation" icon={<PencilLine className="size-5" />}>
              <p>{content.detailedExplanation}</p>
            </LessonSection>

            <LessonSection id="why" title="Why This Matters in Data Engineering" icon={<Network className="size-5" />}>
              <p>{content.dataEngineeringImportance}</p>
            </LessonSection>

            <LessonSection id="examples" title="Real-World Examples" icon={<ListChecks className="size-5" />}>
              <ul className="space-y-3">
                {content.realWorldExamples.map((example) => (
                  <li key={example} className="flex gap-3">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </LessonSection>

            <LessonSection id="diagram" title="Diagram" icon={<Network className="size-5" />}>
              <div className="grid gap-3 md:grid-cols-5">
                {content.diagramSteps.map((step, index) => (
                  <div key={step} className="rounded-lg border border-border bg-muted/35 p-4">
                    <div className="mb-4 flex size-8 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </div>
                    <p className="text-sm font-medium">{step}</p>
                  </div>
                ))}
              </div>
            </LessonSection>

            <LessonSection id="code" title="Code Example" icon={<Code2 className="size-5" />}>
              <pre className="overflow-x-auto rounded-lg border border-border bg-black/40 p-4 text-sm leading-6">
                <code>{content.codeExample}</code>
              </pre>
              <p className="mt-3 text-sm text-muted-foreground">Language: {content.codeLanguage}</p>
            </LessonSection>

            <LessonSection id="tutorial" title="Step-by-Step Tutorial" icon={<ListChecks className="size-5" />}>
              <ol className="space-y-3">
                {content.tutorialSteps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </LessonSection>

            <LessonSection id="exercises" title="Interactive Exercises" icon={<PencilLine className="size-5" />}>
              <div className="grid gap-3 md:grid-cols-2">
                {content.exercises.map((exercise) => (
                  <label key={exercise} className="flex gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-6">
                    <input type="checkbox" className="mt-1 size-4 accent-[var(--primary)]" />
                    <span>{exercise}</span>
                  </label>
                ))}
              </div>
            </LessonSection>

            <LessonSection id="lab" title="Guided Lab" icon={<FlaskConical className="size-5" />}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Build a tiny proof of understanding</CardTitle>
                  <CardDescription>
                    Use this lab to move from reading to doing inside the same topic.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-6">
                  <p>Create a five-row dataset, run the code example, then change one input value and observe the output.</p>
                  <p>Add one bad record, one duplicate record, and one missing value. Write what should happen before you run it.</p>
                  <p>Finish by writing a runbook note: input, output, owner, checks, failure mode, and rollback step.</p>
                </CardContent>
              </Card>
            </LessonSection>

            <LessonSection id="practice" title="Practice Questions" icon={<HelpCircle className="size-5" />}>
              <div className="space-y-3">
                {content.practiceQuestions.map((question) => (
                  <div key={question} className="rounded-lg border border-border p-3 text-sm">
                    {question}
                  </div>
                ))}
              </div>
            </LessonSection>

            <LessonSection id="quiz" title="Quiz" icon={<HelpCircle className="size-5" />}>
              <div className="space-y-4">
                {content.quiz.map((question, index) => (
                  <Card key={question.question}>
                    <CardHeader>
                      <CardTitle className="text-base">Question {index + 1}</CardTitle>
                      <CardDescription>{question.question}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {question.options.map((option) => (
                        <div key={option} className="rounded-md border border-border px-3 py-2 text-sm">
                          {option}
                        </div>
                      ))}
                      <p className="pt-2 text-sm text-primary">Answer: {question.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </LessonSection>

            <LessonSection id="interview" title="Interview Questions" icon={<MessageSquare className="size-5" />}>
              <ul className="space-y-3">
                {content.interviewQuestions.map((question) => (
                  <li key={question} className="rounded-lg border border-border p-3 text-sm">
                    {question}
                  </li>
                ))}
              </ul>
            </LessonSection>

            <LessonSection id="mistakes" title="Common Mistakes" icon={<TriangleAlert className="size-5" />}>
              <ul className="space-y-3">
                {content.commonMistakes.map((mistake) => (
                  <li key={mistake} className="flex gap-3">
                    <TriangleAlert className="mt-1 size-4 shrink-0 text-amber-300" />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </LessonSection>

            <section id="actions" className="scroll-mt-8 py-5">
              <LessonActions lessonId={content.id} title={content.title} />
            </section>

            {related.length > 0 ? (
              <LessonSection id="related" title="Related Lessons" icon={<BookOpen className="size-5" />}>
                <div className="grid gap-3 md:grid-cols-2">
                  {related.map((item) => (
                    <Link key={item.route} href={item.route} className="rounded-lg border border-border p-4 hover:bg-muted">
                      <p className="font-medium">{item.title}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                    </Link>
                  ))}
                </div>
              </LessonSection>
            ) : null}

            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {previous ? (
                <Link href={previous.route} className="rounded-lg border border-border p-4 hover:bg-muted">
                  <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowLeft className="size-4" />
                    Previous lesson
                  </p>
                  <p className="font-medium">{previous.title}</p>
                </Link>
              ) : (
                <div className="rounded-lg border border-border p-4 text-sm text-muted-foreground">No previous lesson</div>
              )}
              {next ? (
                <Link href={next.route} className="rounded-lg border border-border p-4 text-right hover:bg-muted">
                  <p className="mb-2 flex items-center justify-end gap-2 text-sm text-muted-foreground">
                    Next lesson
                    <ArrowRight className="size-4" />
                  </p>
                  <p className="font-medium">{next.title}</p>
                </Link>
              ) : (
                <div className="rounded-lg border border-border p-4 text-sm text-muted-foreground">No next lesson</div>
              )}
            </div>
          </div>
        </article>

        <aside className="hidden border-l border-border bg-card/50 xl:block">
          <div className="sticky top-0 p-4">
            <p className="mb-3 text-sm font-semibold">On this page</p>
            <nav className="space-y-1">
              {content.tableOfContents.map((entry) => (
                <a
                  key={entry.id}
                  href={`#${entry.id}`}
                  className="block rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {entry.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </main>
  );
}

function LessonSection({
  id,
  title,
  icon,
  children,
}: {
  id: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 py-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
          {icon}
        </div>
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      <div className="text-base leading-7 text-foreground/90">{children}</div>
    </section>
  );
}
