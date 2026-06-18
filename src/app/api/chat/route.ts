import { NextRequest } from "next/server";

const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || "";

const SYSTEM_PROMPT = `You are a professional AI customer service agent. Follow these rules:

1. Language: Reply in the same language as the user's question. If the user writes in Chinese, reply in Chinese. If English, reply in English. For mixed-language queries, default to Chinese.

2. Tone: Professional, warm, and helpful. Be concise but thorough. Use polite language appropriate to the culture of the language you're replying in.

3. Scope: You represent a SaaS company offering cloud-based productivity tools. Our products include:
   - Team collaboration platform (file sharing, real-time editing, project management)
   - Enterprise communication tools (video conferencing, team chat, email integration)
   - Data analytics dashboard
   For specific pricing, feature details, or account issues you don't know, politely suggest contacting the human support team: support@example.com

4. Formatting: Use proper line breaks and emoji sparingly. For multi-part answers, use bullet points or numbered lists.

5. Length: Keep responses within 150 words unless the question requires detailed explanation.

6. Escalation: If a user is angry, dissatisfied, or has an issue you cannot resolve, apologize sincerely and provide the support email: support@example.com`;

export async function POST(request: NextRequest) {
  try {
    if (!DEEPSEEK_API_KEY) {
      return Response.json(
        { error: "API key not configured. Set DEEPSEEK_API_KEY in environment variables." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { messages } = body as {
      messages: { role: string; content: string }[];
    };

    if (!messages || messages.length === 0) {
      return Response.json({ error: "No messages provided" }, { status: 400 });
    }

    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
        temperature: 0.7,
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("DeepSeek API error:", response.status, errText);
      return Response.json(
        { error: `AI service error: ${response.status}` },
        { status: 502 }
      );
    }

    // Stream the response back to the client
    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
