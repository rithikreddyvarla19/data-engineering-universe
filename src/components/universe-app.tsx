"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Database,
  GitBranch,
  GraduationCap,
  Layers3,
  Network,
  Play,
  Radar,
  Route,
  Search,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  curriculum,
  findNextLesson,
  formatHours,
  generateRoadmap,
  getHeatmapData,
  getMasteryRadar,
  getTrackCompletedHours,
  getTrackLessonHours,
  getTrackMastery,
  getTrackStatus,
  initialProgress,
  logStudyHours,
  totalCurriculumHours,
  type ProgressLedger,
  type Track,
} from "@/lib/curriculum";
import { askTutor } from "@/lib/api";
import {
  getLearningItemByLessonId,
  getLearningPath,
} from "@/lib/lesson-content";
import { cn } from "@/lib/utils";

const MasteryRadarChart = dynamic(
  () => import("@/components/charts").then((module) => module.MasteryRadarChart),
  {
    ssr: false,
    loading: () => <ChartPlaceholder />,
  },
);

const TrackMasteryBarChart = dynamic(
  () => import("@/components/charts").then((module) => module.TrackMasteryBarChart),
  {
    ssr: false,
    loading: () => <ChartPlaceholder />,
  },
);

const navigation = [
  { value: "dashboard", label: "Dashboard", icon: BarChart3 },
  { value: "roadmap", label: "Roadmap", icon: Route },
  { value: "curriculum", label: "Curriculum", icon: BookOpen },
  { value: "tutor", label: "AI Tutor", icon: Bot },
  { value: "projects", label: "Projects", icon: Trophy },
  { value: "architecture", label: "Architecture", icon: Network },
  { value: "ops", label: "Ops", icon: ServerCog },
];

const architecturePatterns = [
  {
    name: "Batch Lakehouse",
    icon: Layers3,
    flow: ["Sources", "Bronze", "Silver", "Gold", "Warehouse", "BI"],
    tradeoffs: ["High correctness", "Lower operational pressure", "Latency measured in hours"],
  },
  {
    name: "CDC Streaming",
    icon: Zap,
    flow: ["OLTP Logs", "Debezium", "Kafka", "Stream Jobs", "Lakehouse", "Serving"],
    tradeoffs: ["Low latency", "Replayable events", "Stronger operational discipline"],
  },
  {
    name: "Data Mesh",
    icon: GitBranch,
    flow: ["Domains", "Data Products", "Contracts", "Platform APIs", "Catalog", "Consumers"],
    tradeoffs: ["Domain ownership", "Federated governance", "Requires cultural maturity"],
  },
];

const statusTone: Record<string, string> = {
  Mastered: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  Strong: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  Building: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  Started: "border-violet-400/30 bg-violet-400/10 text-violet-200",
  Queued: "border-border bg-muted text-muted-foreground",
};

type TutorMessage = {
  role: "user" | "assistant";
  content: string;
};

export function UniverseApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [hoursPerDay, setHoursPerDay] = useState(3);
  const [progress, setProgress] = useState<ProgressLedger>(initialProgress);
  const [selectedTrackId] = useState("cdc-incremental");
  const [search, setSearch] = useState("");
  const [selectedPattern, setSelectedPattern] = useState(architecturePatterns[0]);
  const [question, setQuestion] = useState(
    "Explain watermarking, idempotency, and replay in CDC pipelines.",
  );
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      role: "assistant",
      content:
        "I am ready. Ask for theory, implementation steps, architecture tradeoffs, labs, quizzes, interview drills, or production review.",
    },
  ]);
  const [isAskingTutor, setIsAskingTutor] = useState(false);

  const plan = useMemo(
    () => generateRoadmap(hoursPerDay, progress),
    [hoursPerDay, progress],
  );
  const radar = useMemo(() => getMasteryRadar(progress), [progress]);
  const heatmap = useMemo(() => getHeatmapData(hoursPerDay), [hoursPerDay]);
  const selectedTrack =
    curriculum.tracks.find((track) => track.id === selectedTrackId) ??
    curriculum.tracks[0];
  const filteredTracks = curriculum.tracks.filter((track) => {
    const haystack = [
      track.title,
      track.level,
      track.mission,
      ...track.domains,
      ...track.tools,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(search.toLowerCase());
  });
  const trackChart = curriculum.tracks.slice(0, 10).map((track) => ({
    name: track.title.replace("Data ", ""),
    mastery: getTrackMastery(track, progress),
  }));

  function updateHours(nextValue: number) {
    setHoursPerDay(Math.min(12, Math.max(1, nextValue)));
  }

  function logHour() {
    setProgress((current) => logStudyHours(selectedTrack.id, 1, current));
  }

  function completeLesson(lessonId: string) {
    const lesson = selectedTrack.lessons.find((candidate) => candidate.id === lessonId);
    if (!lesson) return;
    setProgress((current) => ({
      ...current,
      [lesson.id]: lesson.hours,
    }));
  }

  async function answerQuestion() {
    const trimmed = question.trim();
    if (!trimmed || isAskingTutor) return;

    const weakArea = plan.weakAreas[0] ?? "Data Engineering Fundamentals";
    const localResponse = [
      `Focus: ${weakArea}.`,
      "Theory: define the invariant first, then name the failure modes.",
      "Implementation: make each job restartable with checkpoints, deduplication keys, and observable outputs.",
      "Architecture: separate ingestion, validation, transformation, and serving so each layer can be replayed independently.",
      "Tradeoff: faster pipelines usually move complexity into ordering, schema evolution, and incident response.",
      "Lab: design a small source table, emit updates, replay an old window, and prove the target remains correct.",
    ].join(" ");

    setMessages((current) => [
      ...current,
      { role: "user", content: trimmed },
    ]);
    setQuestion("");

    try {
      setIsAskingTutor(true);
      const response = await askTutor({
        question: trimmed,
        current_track: selectedTrack.id,
        weak_areas: plan.weakAreas,
      });
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: `${response.answer} Provider: ${response.provider}.`,
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: `${localResponse} Provider: local fallback.` },
      ]);
    } finally {
      setIsAskingTutor(false);
    }
  }

  return (
    <main className="min-h-screen text-foreground">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-border bg-sidebar/90 p-4 lg:block">
          <Link href="/learn" className="flex items-center gap-3 rounded-lg px-2 py-3 hover:bg-muted">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Database className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Data Engineering</p>
              <p className="text-xs text-muted-foreground">Universe</p>
            </div>
          </Link>
          <Separator className="my-4" />
          <nav className="space-y-1">
            {navigation.map((item) => (
              <Button
                key={item.value}
                variant={activeTab === item.value ? "secondary" : "ghost"}
                className="w-full justify-start gap-2"
                onClick={() => setActiveTab(item.value)}
              >
                <item.icon className="size-4" />
                {item.label}
              </Button>
            ))}
          </nav>
          <Separator className="my-4" />
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Mastery Target</span>
              <Badge>{curriculum.program.masteryTarget}%</Badge>
            </div>
            <Progress className="mt-3" value={(plan.completedHours / plan.totalHours) * 100} />
            <p className="mt-3 text-xs text-muted-foreground">
              {formatHours(plan.completedHours)} completed across {curriculum.tracks.length} tracks.
            </p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="z-30 border-b border-border bg-background/95 px-4 py-3 backdrop-blur md:sticky md:top-0 md:px-6">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="border-primary/30 text-primary">
                    Complete mastery system
                  </Badge>
                  <Badge variant="secondary">No fixed end date</Badge>
                </div>
                <h1 className="mt-2 text-2xl font-semibold leading-tight md:text-3xl">
                  Data Engineering Universe
                </h1>
              </div>
              <div className="grid gap-2 sm:grid-cols-[1fr_96px_120px]">
                <label className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2">
                  <Clock3 className="size-4 text-primary" />
                  <input
                    aria-label="Study hours per day"
                    type="range"
                    min="1"
                    max="12"
                    step="0.5"
                    value={hoursPerDay}
                    onChange={(event) => updateHours(Number(event.target.value))}
                    className="h-2 w-full accent-[var(--primary)]"
                  />
                </label>
                <Input
                  aria-label="Hours per day"
                  type="number"
                  min={1}
                  max={12}
                  step={0.5}
                  value={hoursPerDay}
                  onChange={(event) => updateHours(Number(event.target.value))}
                  className="h-10"
                />
                <Button onClick={logHour} className="h-10 gap-2">
                  <Play className="size-4" />
                  Log hour
                </Button>
              </div>
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {navigation.map((item) => (
                <Button
                  key={item.value}
                  variant={activeTab === item.value ? "secondary" : "outline"}
                  size="sm"
                  className="shrink-0 gap-2"
                  onClick={() => setActiveTab(item.value)}
                >
                  <item.icon className="size-4" />
                  {item.label}
                </Button>
              ))}
            </div>
          </header>

          <div className="p-4 md:p-6">
            <>
              <Panel active={activeTab === "dashboard"} className="space-y-6">
                <MetricGrid plan={plan} hoursPerDay={hoursPerDay} />
                <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Radar className="size-5 text-primary" />
                        Mastery Radar
                      </CardTitle>
                      <CardDescription>
                        Theory, implementation, architecture, labs, production, and interview readiness.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="h-80">
                      <MasteryRadarChart data={radar} />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CalendarDays className="size-5 text-primary" />
                        Study Heatmap
                      </CardTitle>
                      <CardDescription>Hourly granularity across the next adaptive cycle.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-7 gap-2">
                        {heatmap.map((day) => (
                          <div
                            key={day.day}
                            className="flex aspect-square items-center justify-center rounded-md border border-border text-xs tabular-nums"
                            style={{
                              backgroundColor: `color-mix(in oklch, var(--chart-1) ${Math.round(day.intensity * 70)}%, transparent)`,
                            }}
                            title={`${day.hours} hours`}
                          >
                            {day.hours}
                          </div>
                        ))}
                      </div>
                      <Separator className="my-4" />
                      <div className="space-y-3">
                        {plan.weakAreas.slice(0, 4).map((area) => (
                          <div key={area} className="flex items-center justify-between gap-3 text-sm">
                            <span className="text-muted-foreground">{area}</span>
                            <Badge variant="outline">Review</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Skill Tree</CardTitle>
                    <CardDescription>Each node opens a full track with theory, labs, projects, quizzes, and assessments.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                      {curriculum.tracks.map((track) => (
                        <TrackNode
                          key={track.id}
                          track={track}
                          progress={progress}
                          active={selectedTrack.id === track.id}
                          href={`/learn/${track.id}`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Panel>

              <Panel active={activeTab === "roadmap"} className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="size-5 text-primary" />
                        Dynamic Roadmap
                      </CardTitle>
                      <CardDescription>
                        Recomputed from daily hours, completed lessons, retention needs, and weak areas.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-lg border border-border bg-muted/40 p-4">
                        <p className="text-sm text-muted-foreground">Projected active study span</p>
                        <p className="mt-1 text-3xl font-semibold">{plan.projectedWeeks} weeks</p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          This is a recalculated workload estimate, not a deadline.
                        </p>
                      </div>
                      <div className="space-y-3">
                        {plan.weakAreas.map((area) => (
                          <div key={area} className="flex items-center gap-3 rounded-lg border border-border p-3">
                            <Brain className="size-4 text-amber-300" />
                            <span className="text-sm">{area}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Next Study Sessions</CardTitle>
                      <CardDescription>Generated at {hoursPerDay} hours per day and split by lesson output.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[620px] pr-3">
                        <div className="space-y-3">
                          {plan.sessions.map((session) => (
                            <Link
                              key={`${session.day}-${session.lessonId}-${session.hours}`}
                              href={getLearningItemByLessonId(session.lessonId)?.route ?? getLearningPath(session.trackId, session.lessonTitle)}
                              className="rounded-lg border border-border bg-card p-4"
                            >
                              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <Badge variant="outline">Day {session.day}</Badge>
                                    <Badge variant="secondary">Week {session.week}</Badge>
                                    <Badge>{session.hours}h</Badge>
                                  </div>
                                  <h3 className="mt-3 font-medium">{session.lessonTitle}</h3>
                                  <p className="mt-1 text-sm text-muted-foreground">{session.trackTitle}</p>
                                </div>
                                <Badge variant="outline">{session.type}</Badge>
                              </div>
                              <div className="mt-3 grid gap-2 md:grid-cols-2">
                                {session.outputs.map((output) => (
                                  <div key={output} className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <CheckCircle2 className="size-4 text-emerald-300" />
                                    {output}
                                  </div>
                                ))}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                </div>
              </Panel>

              <Panel active={activeTab === "curriculum"} className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Search className="size-5 text-primary" />
                        Curriculum Index
                      </CardTitle>
                      <CardDescription>{curriculum.tracks.length} tracks covering the modern ecosystem.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search topics, tools, clouds"
                      />
                      <ScrollArea className="h-[620px] pr-3">
                        <div className="space-y-2">
                          {filteredTracks.map((track) => (
                            <Link
                              key={track.id}
                              href={`/learn/${track.id}`}
                              className={cn(
                                "block w-full rounded-lg border border-border p-3 text-left transition hover:bg-muted",
                                selectedTrack.id === track.id && "border-primary bg-primary/10",
                              )}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <span className="text-sm font-medium">{track.title}</span>
                                <ChevronRight className="size-4 text-muted-foreground" />
                              </div>
                              <div className="mt-2 flex flex-wrap gap-2">
                                <Badge variant="outline">{track.level}</Badge>
                                <Badge variant="secondary">{formatHours(track.estimatedHours)}</Badge>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>

                  <TrackDetail
                    track={selectedTrack}
                    progress={progress}
                    onLogHour={logHour}
                    onCompleteLesson={completeLesson}
                  />
                </div>
              </Panel>

              <Panel active={activeTab === "tutor"} className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Bot className="size-5 text-primary" />
                        AI Tutor
                      </CardTitle>
                      <CardDescription>
                        Designed to explain concepts, generate examples, evaluate answers, and adapt the next study move.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ScrollArea className="h-[430px] rounded-lg border border-border bg-muted/30 p-4">
                        <div className="space-y-4">
                          {messages.map((message, index) => (
                            <div
                              key={`${message.role}-${index}`}
                              className={cn(
                                "max-w-[86%] rounded-lg border p-3 text-sm leading-6",
                                message.role === "assistant"
                                  ? "border-primary/20 bg-primary/10"
                                  : "ml-auto border-border bg-card",
                              )}
                            >
                              <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">
                                {message.role === "assistant" ? "Tutor" : "Learner"}
                              </p>
                              {message.content}
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
                        <Textarea
                          value={question}
                          onChange={(event) => setQuestion(event.target.value)}
                          className="min-h-24"
                          placeholder="Ask for a deep explanation, quiz, lab, architecture review, or interview drill."
                        />
                        <Button onClick={answerQuestion} className="gap-2 md:h-full" disabled={isAskingTutor}>
                          <Sparkles className="size-4" />
                          {isAskingTutor ? "Thinking" : "Ask"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Adaptive Signals</CardTitle>
                      <CardDescription>Signals the tutor uses to shape guidance.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {curriculum.learningContract.adaptationSignals.map((signal) => (
                        <div key={signal} className="flex items-center gap-3 rounded-lg border border-border p-3">
                          <Activity className="size-4 text-primary" />
                          <span className="text-sm">{signal}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </Panel>

              <Panel active={activeTab === "projects"} className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {curriculum.capstones.map((capstone) => (
                    <Link key={capstone.id} href={getLearningPath("capstones", capstone.title)}>
                      <Card className="h-full transition hover:border-primary/50 hover:bg-muted/30">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-3">
                          <CardTitle className="text-lg">{capstone.title}</CardTitle>
                          <Badge>{capstone.hours}h</Badge>
                        </div>
                        <CardDescription>{capstone.level}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {capstone.outcomes.map((outcome) => (
                          <div key={outcome} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="size-4 text-emerald-300" />
                            {outcome}
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                    </Link>
                  ))}
                </div>
              </Panel>

              <Panel active={activeTab === "architecture"} className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
                  <Card>
                    <CardHeader>
                      <CardTitle>Architecture Patterns</CardTitle>
                      <CardDescription>Compare major patterns used by enterprise data teams.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {architecturePatterns.map((pattern) => (
                        <Button
                          key={pattern.name}
                          variant={selectedPattern.name === pattern.name ? "secondary" : "outline"}
                          className="h-auto w-full justify-start gap-3 p-3"
                          onClick={() => setSelectedPattern(pattern)}
                        >
                          <pattern.icon className="size-5 text-primary" />
                          <span>{pattern.name}</span>
                        </Button>
                      ))}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>{selectedPattern.name}</CardTitle>
                      <CardDescription>Interactive reference flow with production tradeoffs.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
                        {selectedPattern.flow.map((step, index) => (
                          <div key={step} className="relative rounded-lg border border-border bg-muted/35 p-4">
                            <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                              {index + 1}
                            </div>
                            <p className="mt-4 text-sm font-medium">{step}</p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-3 md:grid-cols-3">
                        {selectedPattern.tradeoffs.map((tradeoff) => (
                          <div key={tradeoff} className="rounded-lg border border-border p-4">
                            <ShieldCheck className="mb-3 size-5 text-primary" />
                            <p className="text-sm text-muted-foreground">{tradeoff}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </Panel>

              <Panel active={activeTab === "ops"} className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
                  <Card>
                    <CardHeader>
                      <CardTitle>Mastery by Track</CardTitle>
                      <CardDescription>Operational view of weak and strong areas.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-96">
                      <TrackMasteryBarChart data={trackChart} />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Learning Contract</CardTitle>
                      <CardDescription>Every lesson template generated by the backend.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {curriculum.learningContract.lessonIncludes.map((item) => (
                        <div key={item} className="flex items-center gap-3 rounded-lg border border-border p-3">
                          <GraduationCap className="size-4 text-primary" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </Panel>
            </>
          </div>
        </section>
      </div>
    </main>
  );
}

function ChartPlaceholder() {
  return (
    <div className="flex h-full items-center justify-center rounded-lg border border-border bg-muted/30">
      <BarChart3 className="size-6 text-muted-foreground" />
    </div>
  );
}

function Panel({
  active,
  className,
  children,
}: {
  active: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (!active) return null;
  return <section className={className}>{children}</section>;
}

function MetricGrid({
  plan,
  hoursPerDay,
}: {
  plan: ReturnType<typeof generateRoadmap>;
  hoursPerDay: number;
}) {
  const metrics = [
    {
      label: "Total curriculum",
      value: formatHours(totalCurriculumHours),
      note: "Lessons plus capstones",
      icon: BookOpen,
    },
    {
      label: "Completed",
      value: formatHours(plan.completedHours),
      note: `${Math.round((plan.completedHours / plan.totalHours) * 100)}% of lesson hours`,
      icon: CheckCircle2,
    },
    {
      label: "Daily capacity",
      value: `${hoursPerDay}h`,
      note: "Roadmap recalculates instantly",
      icon: Clock3,
    },
    {
      label: "Weak areas",
      value: String(plan.weakAreas.length),
      note: "Prioritized for review",
      icon: Brain,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.label}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.label}</CardTitle>
            <metric.icon className="size-5 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{metric.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{metric.note}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TrackNode({
  track,
  progress,
  active,
  href,
}: {
  track: Track;
  progress: ProgressLedger;
  active: boolean;
  href: string;
}) {
  const mastery = getTrackMastery(track, progress);
  const status = getTrackStatus(track, progress);

  return (
    <Link
      href={href}
      className={cn(
        "block rounded-lg border border-border bg-card p-4 text-left transition hover:border-primary/50 hover:bg-muted/40",
        active && "border-primary bg-primary/10",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{track.title}</p>
          <p className="mt-1 text-xs text-muted-foreground">{track.level}</p>
        </div>
        <Badge className={cn("border", statusTone[status])}>{status}</Badge>
      </div>
      <Progress className="mt-4" value={mastery} />
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>{mastery}% mastery</span>
        <span>{track.domains.length} topics</span>
      </div>
    </Link>
  );
}

function TrackDetail({
  track,
  progress,
  onLogHour,
  onCompleteLesson,
}: {
  track: Track;
  progress: ProgressLedger;
  onLogHour: () => void;
  onCompleteLesson: (lessonId: string) => void;
}) {
  const mastery = getTrackMastery(track, progress);
  const completedHours = getTrackCompletedHours(track, progress);
  const lessonHours = getTrackLessonHours(track);
  const nextLesson = findNextLesson(track, progress);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge>{track.level}</Badge>
              <Badge variant="secondary">{formatHours(track.estimatedHours)}</Badge>
              <Badge variant="outline">{track.tools.length} tools</Badge>
            </div>
            <CardTitle className="mt-3 text-2xl">{track.title}</CardTitle>
            <CardDescription className="mt-2 max-w-3xl">{track.mission}</CardDescription>
          </div>
          <Button onClick={onLogHour} className="gap-2">
            <Clock3 className="size-4" />
            Log 1h here
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs text-muted-foreground">Mastery</p>
            <p className="mt-1 text-3xl font-semibold">{mastery}%</p>
            <Progress className="mt-3" value={mastery} />
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs text-muted-foreground">Lesson hours</p>
            <p className="mt-1 text-3xl font-semibold">
              {Math.round(completedHours)}/{lessonHours}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">Tracked at hourly granularity.</p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs text-muted-foreground">Next lesson</p>
            <p className="mt-1 text-sm font-medium">{nextLesson.title}</p>
            <Badge variant="outline" className="mt-3">{nextLesson.type}</Badge>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            {track.lessons.map((lesson) => {
              const completed = Math.min(progress[lesson.id] ?? 0, lesson.hours);
              const pct = lesson.hours ? completed / lesson.hours : 0;
              return (
                <div key={lesson.id} className="rounded-lg border border-border p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                      <Link
                        href={getLearningItemByLessonId(lesson.id)?.route ?? getLearningPath(track.id, lesson.title)}
                        className="font-medium hover:text-primary"
                      >
                        {lesson.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="outline">{lesson.type}</Badge>
                        <Badge variant="secondary">{completed}/{lesson.hours}h</Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => onCompleteLesson(lesson.id)}>
                      Complete
                    </Button>
                  </div>
                  <Progress className="mt-4" value={pct * 100} />
                  <div className="mt-3 grid gap-2 md:grid-cols-2">
                    {lesson.outputs.map((output) => (
                      <div key={output} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="size-4 text-emerald-300" />
                        {output}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-4">
            <InfoList title="Domains" items={track.domains} trackId={track.id} icon={<Layers3 className="size-4 text-primary" />} />
            <InfoList title="Labs" items={track.labs} trackId={track.id} icon={<Zap className="size-4 text-primary" />} />
            <InfoList title="Projects" items={track.projects} trackId={track.id} icon={<Trophy className="size-4 text-primary" />} />
            <InfoList title="Assessment" items={track.assessment} trackId={track.id} icon={<Target className="size-4 text-primary" />} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoList({
  title,
  items,
  trackId,
  icon,
}: {
  title: string;
  items: string[];
  trackId: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="mb-3 flex items-center gap-2">
        {icon}
        <h3 className="font-medium">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Link key={item} href={getLearningPath(trackId, item)}>
            <Badge variant="outline" className="transition hover:border-primary hover:text-primary">
              {item}
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}
