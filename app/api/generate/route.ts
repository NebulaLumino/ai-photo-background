import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are an expert product photographer and e-commerce visual specialist. Generate a product photography enhancement guide including: 1) Background removal technique, 2) Edge refinement notes, 3) Shadow and reflection suggestions, 4) Background replacement options with settings, 5) Lighting and color correction notes, 6) Ghost mannequin technique for clothing, 7) Export settings for e-commerce platforms.` },
        { role: "user", content: prompt },
      ],
      max_tokens: 2048,
    });
    const result = completion.choices[0]?.message?.content || "No output.";
    return NextResponse.json({ result });
  } catch (err: any) {
    console.error("API error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}
