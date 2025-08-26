// frontend/app/api/generate-plan/route.js
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, age, weight, skinType, goals } = await req.json();

    const prompt = `
    Generate a personalized detailed health and beauty plan for:
    Name: ${name}
    Age: ${age}
    Weight: ${weight} kg
    Skin Type: ${skinType}
    Goal: ${goals}

    ✅ Please reply in natural human-friendly text (not JSON).
    ✅ Use paragraphs and clear headings (Diet Plan, Skincare Routine, Lifestyle, Pro Tips).
    ✅ Make the response long, professional and practical.
    `;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`, // safe on server side
      },
      body: JSON.stringify({
        model: "llama3-70b-8192", // ✅ Correct Groq model
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Groq API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const plan = data?.choices?.[0]?.message?.content || "⚠️ No plan generated.";

    return NextResponse.json({ ok: true, reply: plan });
  } catch (err) {
    console.error("❌ API Route Error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
