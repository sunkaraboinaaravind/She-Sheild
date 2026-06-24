import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  try {
    const { messages, apiKey } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const keyToUse = apiKey || process.env.GEMINI_API_KEY;

    // Use a more dynamic mock response if no key is available
    if (!keyToUse) {
      console.warn("GEMINI_API_KEY is not set. Using mock response.");
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      const lastMessage = messages[messages.length - 1].content.toLowerCase();
      const isEmergency = lastMessage.includes("help") || lastMessage.includes("danger") || lastMessage.includes("unsafe") || lastMessage.includes("emergency");
      
      let reply = "I am here for you. Please let me know your location or if you want me to contact someone.";
      if (isEmergency) {
        reply = "I understand you are in danger. I am auto-triggering the emergency protocols now. Stay calm.";
      } else if (lastMessage.includes("hi") || lastMessage.includes("hello")) {
        reply = "Hello. I am the She Shield assistant. How can I help keep you safe today?";
      } else if (lastMessage.includes("where")) {
        reply = "I can track your location if you use the SOS or Check-in features.";
      } else if (lastMessage.length > 20) {
        reply = "I'm listening. Could you confirm if you are currently in a safe place?";
      }

      return NextResponse.json(
        { 
          message: reply,
          isEmergency
        },
        { status: 200 }
      );
    }

    const ai = new GoogleGenAI({ apiKey: keyToUse });
    
    // Format conversation history for Gemini
    const contents = messages
      .filter((m: any) => m.role === "user" || m.role === "assistant")
      .map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));

    const systemInstruction = `You are "She Shield Assistant", a highly empathetic, concise, and critical safety AI for women.
Your job is to assess if the user is in immediate danger. Keep responses short (1-3 sentences) and calming.
If the user explicitly says they are in danger, being followed, need help, or feel unsafe, you MUST include the exact phrase "[EMERGENCY_DETECTED]" in your response.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const aiText = response.text || "I am here. Please let me know if you need help.";
    const isEmergency = aiText.includes("[EMERGENCY_DETECTED]");
    
    const cleanMessage = aiText.replace("[EMERGENCY_DETECTED]", "").trim();

    return NextResponse.json(
      { 
        message: cleanMessage,
        isEmergency
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
