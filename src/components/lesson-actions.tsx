"use client";

import { useState } from "react";
import { Bot, CheckCircle2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function LessonActions({
  lessonId,
  title,
}: {
  lessonId: string;
  title: string;
}) {
  const [completed, setCompleted] = useState(
    () =>
      typeof window !== "undefined" &&
      localStorage.getItem(`lesson-complete:${lessonId}`) === "true",
  );
  const [notes, setNotes] = useState(() =>
    typeof window !== "undefined"
      ? (localStorage.getItem(`lesson-notes:${lessonId}`) ?? "")
      : "",
  );
  const [saved, setSaved] = useState(false);

  function markCompleted() {
    localStorage.setItem(`lesson-complete:${lessonId}`, "true");
    setCompleted(true);
  }

  function saveNotes() {
    localStorage.setItem(`lesson-notes:${lessonId}`, notes);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  function askTutor() {
    const prompt = encodeURIComponent(`Teach me ${title} with examples, exercises, and interview questions.`);
    window.location.href = `/ai-tutor?question=${prompt}`;
  }

  return (
    <div className="space-y-3 rounded-lg border border-border bg-card p-4">
      <h2 className="text-lg font-semibold">Notes and Actions</h2>
      <Textarea
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        className="min-h-32"
        placeholder="Add your notes, doubts, commands, examples, or mistakes to review later."
      />
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button onClick={markCompleted} className="gap-2">
          <CheckCircle2 className="size-4" />
          {completed ? "Completed" : "Mark as completed"}
        </Button>
        <Button onClick={saveNotes} variant="outline" className="gap-2">
          <Save className="size-4" />
          {saved ? "Saved" : "Save notes"}
        </Button>
        <Button onClick={askTutor} variant="secondary" className="gap-2">
          <Bot className="size-4" />
          Ask AI Tutor
        </Button>
      </div>
    </div>
  );
}
