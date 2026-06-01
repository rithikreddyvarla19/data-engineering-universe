import Link from "next/link";
import { ArrowLeft, CalendarDays, CheckCircle2, Route, Target } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatHours, generateRoadmap, initialProgress } from "@/lib/curriculum";
import { getLearningItemByLessonId, getLearningPath } from "@/lib/lesson-content";

export default function RoadmapPage() {
  const plan = generateRoadmap(3, initialProgress, 40);

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/learn" className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm hover:bg-muted">
            <ArrowLeft className="size-4" />
            Learn
          </Link>
          <Badge>{formatHours(plan.remainingHours)} remaining</Badge>
          <Badge variant="secondary">{plan.projectedWeeks} weeks</Badge>
          <Badge variant="outline">3h/day</Badge>
        </div>

        <header>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">Roadmap</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
            Study order with every session linked to the full lesson page.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Route className="size-5 text-primary" />
                Remaining
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">{formatHours(plan.remainingHours)}</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CalendarDays className="size-5 text-primary" />
                Projected
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">{plan.projectedWeeks} weeks</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="size-5 text-primary" />
                Weak Areas
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">{plan.weakAreas.length}</CardContent>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-[320px_1fr]">
          <Card>
            <CardHeader>
              <CardTitle>Priority Review</CardTitle>
              <CardDescription>Areas to revisit before moving faster.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {plan.weakAreas.map((area) => (
                <div key={area} className="rounded-lg border border-border p-3 text-sm">
                  {area}
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-3">
            {plan.sessions.map((session) => {
              const route = getLearningItemByLessonId(session.lessonId)?.route ?? getLearningPath(session.trackId, session.lessonTitle);

              return (
                <Link
                  key={`${session.day}-${session.lessonId}-${session.hours}`}
                  href={route}
                  className="block rounded-lg border border-border bg-card p-4 hover:border-primary/50 hover:bg-muted/30"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Day {session.day}</Badge>
                        <Badge variant="secondary">Week {session.week}</Badge>
                        <Badge>{session.hours}h</Badge>
                      </div>
                      <h2 className="mt-3 font-medium">{session.lessonTitle}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">{session.trackTitle}</p>
                    </div>
                    <Badge variant="outline">{session.type}</Badge>
                  </div>
                  <div className="mt-3 grid gap-2 md:grid-cols-2">
                    {session.outputs.map((output) => (
                      <div key={output} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="size-4 text-primary" />
                        {output}
                      </div>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
