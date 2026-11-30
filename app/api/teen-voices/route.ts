import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      topic?: unknown;
      age?: unknown;
      story?: unknown;
    };

    const topic = typeof body.topic === "string" && body.topic.trim() ? body.topic.trim() : "School & Subjects";
    const age = typeof body.age === "string" ? body.age.trim().slice(0, 24) : "";
    const story = typeof body.story === "string" ? body.story.trim() : "";

    if (story.length < 20 || story.length > 400) {
      return NextResponse.json(
        { error: "Story must be between 20 and 400 characters." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      voice: {
        id: `teen-${Date.now()}`,
        topic,
        meta: age ? `Anonymous · ${age}` : "Anonymous",
        text: `"${story}"`,
        isUser: true,
      },
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
