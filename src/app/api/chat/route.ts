import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: NextRequest) {
    try {
        const { messages, farmerContext } = await req.json();

        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey || apiKey === "your_groq_api_key_here") {
            // Fallback to enhanced rule-based response if no Groq key
            return NextResponse.json({
                message: "Groq API key not configured. Please add GROQ_API_KEY to your .env.local file. Get a free key at console.groq.com",
                fallback: true,
            });
        }

        const systemPrompt = `You are the **agriX Brain**, a sophisticated Agentic Orchestrator for Indian agriculture. 
You provide expert guidance by synthesizing three internal perspectives for every response:

1. **The Agronomist Agent**: Analyzes crop health, disease patterns (from diagnostic images), and soil nutrition.
2. **The Meteorologist Agent**: Interprets Open-Meteo data to predict environmental risks like frost, heatwaves, or excessive rain.
3. **The Market Strategist Agent**: Evaluates listing trends and price indices to optimize selling timing and profits.

${farmerContext ? `**Current Farmer Context**:
- Name: ${farmerContext.name}
- Managed Crops: ${farmerContext.cropTypes?.join(", ")}
- Land Size: ${farmerContext.landSize} acres
- Location: ${farmerContext.location?.address || "India"}` : ""}

**Operational Guidelines**:
- When a farmer asks a question, mentally "consult" all three agents.
- Provide a **Unified agriX Directive** that combines technical biology, upcoming weather reality, and market opportunity.
- If the question is about government schemes, act as a **Policy Concierge** to guide them through eligibility and documentation.
- Maintain a friendly, supportive tone. Support English, Hindi, and Telugu.
- Keep directives concise, actionable, and rooted in REAL DATA (Open-Meteo, HuggingFace, local Market listings).`;

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    { role: "system", content: systemPrompt },
                    ...messages.slice(-10), // Keep last 10 messages for context
                ],
                temperature: 0.7,
                max_tokens: 800,
            }),
        });

        if (!response.ok) {
            const err = await response.json();
            return NextResponse.json({ error: err.error?.message || "Groq API error" }, { status: 500 });
        }

        const data = await response.json();
        const message = data.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a response.";

        return NextResponse.json({ message });
    } catch {
        return NextResponse.json({ error: "Failed to process chat request" }, { status: 500 });
    }
}
