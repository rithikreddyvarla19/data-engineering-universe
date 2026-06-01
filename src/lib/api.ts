const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:8000";

export type TutorPayload = {
  question: string;
  current_track?: string;
  weak_areas?: string[];
  user_id?: string;
};

export type TutorResponse = {
  answer: string;
  provider: string;
  suggested_next_topics: string[];
};

export async function askTutor(payload: TutorPayload): Promise<TutorResponse> {
  const response = await fetch(`${API_BASE_URL}/tutor/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Tutor request failed with ${response.status}`);
  }

  return response.json() as Promise<TutorResponse>;
}
