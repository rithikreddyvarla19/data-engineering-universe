"use client";

import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { askTutor } from "@/lib/api";
import { cn } from "@/lib/utils";

type TutorMessage = {
  role: "user" | "assistant";
  content: string;
};

export function AiTutorPage({ initialQuestion }: { initialQuestion?: string }) {
  const [question, setQuestion] = useState(
    initialQuestion || "Explain ETL, ELT, data pipelines, and what I should learn first."
  );
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      role: "assistant",
      content:
        "Ask for an explanation, a small example, a quiz, an interview drill, or a lab plan. I will answer with a data engineering learning path.",
    },
  ]);
  const [isAsking, setIsAsking] = useState(false);

  async function submitQuestion() {
    const trimmed = question.trim();
    if (!trimmed || isAsking) return;

    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setQuestion("");
    setIsAsking(true);

    try {
      const response = await askTutor({
        question: trimmed,
        current_track: "de-fundamentals",
        weak_areas: ["Foundations", "SQL Mastery", "Data Engineering Fundamentals"],
      });
      setMessages((current) => [
        ...current,
        { role: "assistant", content: `${response.answer} Provider: ${response.provider}.` },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "Start with the definition, then build a tiny example. For data engineering, name the source, target, transformation, quality checks, schedule, owner, and failure plan. Practice by drawing the pipeline, writing one query or script, adding a bad input, and explaining how you would monitor it. Provider: local fallback.",
        },
      ]);
    } finally {
      setIsAsking(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="size-5 text-primary" />
            AI Tutor
          </CardTitle>
          <CardDescription>Concept explanations, quizzes, labs, examples, and interview practice.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="min-h-[420px] space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "max-w-[88%] rounded-lg border p-3 text-sm leading-6",
                  message.role === "assistant" ? "border-primary/20 bg-primary/10" : "ml-auto border-border bg-card"
                )}
              >
                <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">
                  {message.role === "assistant" ? "Tutor" : "Learner"}
                </p>
                {message.content}
              </div>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr_auto]">
            <Textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              className="min-h-28"
              placeholder="Ask about a lesson, project, lab, quiz, or interview topic."
            />
            <Button onClick={submitQuestion} disabled={isAsking} className="gap-2 md:h-full">
              {isAsking ? <Sparkles className="size-4" /> : <Send className="size-4" />}
              {isAsking ? "Thinking" : "Ask"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Study Prompts</CardTitle>
          <CardDescription>Good prompts for learning from zero.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {[
            "Teach me SQL joins like I am new to databases.",
            "Create a hands-on lab for incremental loading.",
            "Quiz me on Python data pipeline error handling.",
            "Give me interview questions for Apache Spark.",
            "Explain how Power BI connects to a warehouse.",
          ].map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setQuestion(prompt)}
              className="w-full rounded-lg border border-border p-3 text-left hover:bg-muted"
            >
              {prompt}
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
