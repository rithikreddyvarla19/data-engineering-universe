import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Layers3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatHours } from "@/lib/curriculum";
import { getCurriculumTree, getTrackModules } from "@/lib/lesson-content";

export function generateStaticParams() {
  return getCurriculumTree().map(({ track }) => ({
    trackId: track.id,
  }));
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ trackId: string }>;
}) {
  const { trackId } = await params;
  const treeEntry = getCurriculumTree().find(({ track }) => track.id === trackId);

  if (!treeEntry) {
    notFound();
  }

  const { track } = treeEntry;
  const modules = getTrackModules(track.id);

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/learn" className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm hover:bg-muted">
            <ArrowLeft className="size-4" />
            Learn
          </Link>
          <Badge>{track.level}</Badge>
          <Badge variant="secondary">{formatHours(track.estimatedHours)}</Badge>
          <Badge variant="outline">{modules.length} modules</Badge>
        </div>

        <header>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">{track.title}</h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-muted-foreground md:text-lg">{track.mission}</p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="size-5 text-primary" />
                Lessons
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">
              {modules.reduce((sum, module) => sum + module.itemCount, 0)}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Layers3 className="size-5 text-primary" />
                Modules
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">{modules.length}</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CheckCircle2 className="size-5 text-primary" />
                Practice Items
              </CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">{track.labs.length + track.projects.length + track.assessment.length}</CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          {modules.map((module) => (
            <Card key={`${module.trackId}-${module.moduleSlug}`}>
              <CardHeader>
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle>
                      <Link href={module.route} className="hover:text-primary">
                        {module.moduleTitle}
                      </Link>
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {module.itemCount} lessons, labs, projects, and practice items.
                    </CardDescription>
                  </div>
                  <Link
                    href={module.route}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-border px-3 text-sm hover:bg-muted"
                  >
                    Open module
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {module.lessons.map((item) => (
                    <Link key={item.route} href={item.route} className="rounded-lg border border-border p-4 hover:bg-muted">
                      <div className="mb-2 flex flex-wrap gap-2">
                        <Badge variant="outline">{item.kind}</Badge>
                        <Badge variant="secondary">{item.estimatedHours}h</Badge>
                      </div>
                      <p className="font-medium">{item.title}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
