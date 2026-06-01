import Link from "next/link";
import {
  BookOpen,
  Bot,
  FlaskConical,
  Gauge,
  GraduationCap,
  HelpCircle,
  Layers3,
  Route,
  Trophy,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { LearningSearch } from "@/components/learning-search";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { curriculum, formatHours } from "@/lib/curriculum";
import {
  featuredLabItems,
  featuredProjectItems,
  featuredQuizItems,
  getContentStats,
  getTrackModules,
} from "@/lib/lesson-content";

const navLinks = [
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/roadmap", label: "Roadmap", icon: Route },
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/projects", label: "Projects", icon: Trophy },
  { href: "/labs", label: "Labs", icon: FlaskConical },
  { href: "/quiz", label: "Quiz", icon: HelpCircle },
  { href: "/ai-tutor", label: "AI Tutor", icon: Bot },
];

export default function LearnHomePage() {
  const stats = getContentStats();

  const statCards = [
    { label: "Beginner lessons", value: stats.beginnerLessons },
    { label: "SQL lessons", value: stats.sqlLessons },
    { label: "Python lessons", value: stats.pythonLessons },
    { label: "ETL and DE lessons", value: stats.etlDataEngineeringLessons },
    { label: "BI and Power BI", value: stats.biPowerBiLessons },
    { label: "Cloud lessons", value: stats.cloudLessons },
    { label: "Project guides", value: stats.projectGuides },
    { label: "Labs", value: stats.labs },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 px-4 py-4 md:sticky md:top-0 md:z-20 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <Badge variant="outline" className="border-primary/30 text-primary">
              Learning platform
            </Badge>
            <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">Learn Data Engineering</h1>
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-border px-3 text-sm hover:bg-muted"
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 md:px-8">
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers3 className="size-5 text-primary" />
              <h2 className="text-2xl font-semibold">Curriculum</h2>
            </div>
            <div className="space-y-5">
              {curriculum.tracks.map((track) => {
                const modules = getTrackModules(track.id);

                return (
                  <Card key={track.id}>
                    <CardHeader>
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                          <div className="flex flex-wrap gap-2">
                            <Badge>{track.level}</Badge>
                            <Badge variant="secondary">{formatHours(track.estimatedHours)}</Badge>
                            <Badge variant="outline">{modules.length} modules</Badge>
                          </div>
                          <CardTitle className="mt-3 text-2xl">
                            <Link href={`/learn/${track.id}`} className="hover:text-primary">
                              {track.title}
                            </Link>
                          </CardTitle>
                          <CardDescription className="mt-2 max-w-3xl">{track.mission}</CardDescription>
                        </div>
                        <Link
                          href={`/learn/${track.id}`}
                          className="inline-flex h-10 items-center justify-center rounded-lg border border-border px-3 text-sm hover:bg-muted"
                        >
                          Open track
                        </Link>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                        {modules.map((module) => (
                          <Link
                            key={`${module.trackId}-${module.moduleSlug}`}
                            href={module.route}
                            className="rounded-lg border border-border p-4 hover:border-primary/50 hover:bg-muted/30"
                          >
                            <p className="font-medium">{module.moduleTitle}</p>
                            <p className="mt-2 text-sm text-muted-foreground">
                              {module.itemCount} lessons and practice items
                            </p>
                          </Link>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Search Lessons</CardTitle>
                <CardDescription>Topics across lessons, labs, and projects.</CardDescription>
              </CardHeader>
              <CardContent>
                <LearningSearch />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="size-5 text-primary" />
                  Start Here
                </CardTitle>
                <CardDescription>Foundational lessons seeded with full study pages.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {featuredQuizItems.slice(0, 8).map((item) => (
                  <Link key={item.route} href={item.route} className="block rounded-lg border border-border p-3 hover:bg-muted">
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.trackTitle}</p>
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FlaskConical className="size-5 text-primary" />
                  Labs
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {featuredLabItems.slice(0, 5).map((item) => (
                  <Link key={item.route} href={item.route} className="block rounded-lg border border-border p-3 hover:bg-muted">
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.trackTitle}</p>
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="size-5 text-primary" />
                  Projects
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {featuredProjectItems.slice(0, 5).map((item) => (
                  <Link key={item.route} href={item.route} className="block rounded-lg border border-border p-3 hover:bg-muted">
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.trackTitle}</p>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </aside>
        </section>
      </div>
    </main>
  );
}
