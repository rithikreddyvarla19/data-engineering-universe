import data from "@/data/curriculum.json";

export type Lesson = {
  id: string;
  title: string;
  hours: number;
  type: string;
  outputs: string[];
};

export type Track = {
  id: string;
  title: string;
  level: string;
  estimatedHours: number;
  mission: string;
  domains: string[];
  tools: string[];
  lessons: Lesson[];
  labs: string[];
  projects: string[];
  assessment: string[];
};

export type Capstone = {
  id: string;
  title: string;
  level: string;
  hours: number;
  outcomes: string[];
};

export type Curriculum = {
  program: {
    name: string;
    mission: string;
    version: string;
    masteryTarget: number;
    cadence: string;
  };
  masteryDimensions: string[];
  tracks: Track[];
  capstones: Capstone[];
  learningContract: {
    lessonIncludes: string[];
    progressTracked: string[];
    adaptationSignals: string[];
  };
};

export type ProgressLedger = Record<string, number>;

export type RoadmapSession = {
  day: number;
  week: number;
  trackId: string;
  trackTitle: string;
  lessonId: string;
  lessonTitle: string;
  hours: number;
  type: string;
  outputs: string[];
};

export type RoadmapPlan = {
  totalHours: number;
  completedHours: number;
  remainingHours: number;
  projectedDays: number;
  projectedWeeks: number;
  sessions: RoadmapSession[];
  weakAreas: string[];
  nextReviewTopics: string[];
};

export const curriculum = data as Curriculum;

export const allLessons = curriculum.tracks.flatMap((track) =>
  track.lessons.map((lesson) => ({
    ...lesson,
    trackId: track.id,
    trackTitle: track.title,
  })),
);

export const totalCurriculumHours =
  curriculum.tracks.reduce((sum, track) => sum + track.estimatedHours, 0) +
  curriculum.capstones.reduce((sum, capstone) => sum + capstone.hours, 0);

export const totalLessonHours = allLessons.reduce(
  (sum, lesson) => sum + lesson.hours,
  0,
);

export const initialProgress: ProgressLedger = {
  "foundations-001": 8,
  "foundations-002": 6,
  "foundations-003": 4,
  "sql-001": 7,
  "python-001": 5,
  "fundamentals-001": 6,
  "modeling-001": 3,
  "cdc-001": 2,
};

export function clampHours(value: number) {
  if (!Number.isFinite(value)) return 1;
  return Math.min(12, Math.max(1, Math.round(value * 2) / 2));
}

export function getCompletedHours(progress: ProgressLedger) {
  return allLessons.reduce((sum, lesson) => {
    return sum + Math.min(progress[lesson.id] ?? 0, lesson.hours);
  }, 0);
}

export function getTrackCompletedHours(track: Track, progress: ProgressLedger) {
  return track.lessons.reduce((sum, lesson) => {
    return sum + Math.min(progress[lesson.id] ?? 0, lesson.hours);
  }, 0);
}

export function getTrackLessonHours(track: Track) {
  return track.lessons.reduce((sum, lesson) => sum + lesson.hours, 0);
}

export function getTrackMastery(track: Track, progress: ProgressLedger) {
  const lessonHours = getTrackLessonHours(track);
  const completedHours = getTrackCompletedHours(track, progress);
  const completionScore = lessonHours ? (completedHours / lessonHours) * 76 : 0;
  const projectSignal = Math.min(track.projects.length * 4, 12);
  const labSignal = Math.min(track.labs.length * 3, 12);

  return Math.min(100, Math.round(completionScore + projectSignal + labSignal));
}

export function getTrackStatus(track: Track, progress: ProgressLedger) {
  const mastery = getTrackMastery(track, progress);
  if (mastery >= curriculum.program.masteryTarget) return "Mastered";
  if (mastery >= 65) return "Strong";
  if (mastery >= 35) return "Building";
  if (mastery > 0) return "Started";
  return "Queued";
}

export function generateRoadmap(
  hoursPerDay: number,
  progress: ProgressLedger,
  sessionLimit = 35,
): RoadmapPlan {
  const dailyHours = clampHours(hoursPerDay);
  const completedHours = getCompletedHours(progress);
  const remainingHours = Math.max(totalLessonHours - completedHours, 0);
  const projectedDays = Math.max(1, Math.ceil(remainingHours / dailyHours));
  const projectedWeeks = Math.max(1, Math.ceil(projectedDays / 7));
  const sessions: RoadmapSession[] = [];

  let day = 1;
  let capacity = dailyHours;

  for (const lesson of allLessons) {
    let lessonRemaining = Math.max(
      lesson.hours - Math.min(progress[lesson.id] ?? 0, lesson.hours),
      0,
    );

    while (lessonRemaining > 0 && sessions.length < sessionLimit) {
      const hours = Math.min(capacity, lessonRemaining);
      sessions.push({
        day,
        week: Math.ceil(day / 7),
        trackId: lesson.trackId,
        trackTitle: lesson.trackTitle,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        hours,
        type: lesson.type,
        outputs: lesson.outputs,
      });

      lessonRemaining -= hours;
      capacity -= hours;

      if (capacity <= 0) {
        day += 1;
        capacity = dailyHours;
      }
    }

    if (sessions.length >= sessionLimit) break;
  }

  const weakAreas = curriculum.tracks
    .map((track) => ({
      title: track.title,
      score: getTrackMastery(track, progress),
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 5)
    .map((area) => area.title);

  const nextReviewTopics = allLessons
    .filter((lesson) => (progress[lesson.id] ?? 0) > 0)
    .slice(0, 6)
    .map((lesson) => lesson.title);

  return {
    totalHours: totalLessonHours,
    completedHours,
    remainingHours,
    projectedDays,
    projectedWeeks,
    sessions,
    weakAreas,
    nextReviewTopics,
  };
}

export function findNextLesson(track: Track, progress: ProgressLedger) {
  return (
    track.lessons.find((lesson) => (progress[lesson.id] ?? 0) < lesson.hours) ??
    track.lessons[track.lessons.length - 1]
  );
}

export function logStudyHours(
  trackId: string,
  hours: number,
  progress: ProgressLedger,
) {
  const track =
    curriculum.tracks.find((candidate) => candidate.id === trackId) ??
    curriculum.tracks[0];
  const lesson = findNextLesson(track, progress);
  const next = { ...progress };
  next[lesson.id] = Math.min(lesson.hours, (next[lesson.id] ?? 0) + hours);
  return next;
}

export function getMasteryRadar(progress: ProgressLedger) {
  const completed = getCompletedHours(progress);
  const base = Math.min(100, (completed / totalLessonHours) * 100);
  const labs = curriculum.tracks.reduce((sum, track) => {
    const trackProgress = getTrackCompletedHours(track, progress);
    return sum + (trackProgress > 0 ? track.labs.length : 0);
  }, 0);
  const productionTracks = curriculum.tracks.filter(
    (track) => getTrackMastery(track, progress) > 25,
  ).length;

  return [
    { dimension: "Theory", score: Math.min(100, Math.round(base + 18)) },
    { dimension: "Implementation", score: Math.min(100, Math.round(base + 11)) },
    { dimension: "Architecture", score: Math.min(100, Math.round(base + 9)) },
    { dimension: "Tradeoffs", score: Math.min(100, Math.round(base + 6)) },
    { dimension: "Labs", score: Math.min(100, labs * 4) },
    { dimension: "Production", score: Math.min(100, productionTracks * 7) },
    { dimension: "Interview", score: Math.min(100, Math.round(base + 4)) },
  ];
}

export function getHeatmapData(hoursPerDay: number) {
  const base = clampHours(hoursPerDay);
  return Array.from({ length: 28 }, (_, index) => {
    const wave = [0.4, 0.75, 1, 0.6, 0.9, 0.35, 0.15][index % 7];
    return {
      day: index + 1,
      hours: Math.round(base * wave * 10) / 10,
      intensity: Math.min(1, wave),
    };
  });
}

export function formatHours(hours: number) {
  return `${Math.round(hours).toLocaleString()}h`;
}
