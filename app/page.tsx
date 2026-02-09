"use client";

import { VoiceProvider, useVoice } from "@humeai/voice-react";

function InterviewUI() {
  const { connect, disconnect, status } = useVoice();

  const startInterview = async () => {
    try {
      await connect({
        auth: {
          type: "apiKey",
          value: process.env.NEXT_PUBLIC_HUME_API_KEY!,
        },
        configId: process.env.NEXT_PUBLIC_HUME_CONFIG_ID!,
      });
    } catch (err) {
      console.error("Failed to connect:", err);
    }
  };

  return (
    <main style={{ padding: 40 }}>
      <h1>🎤 AI Mock Interview</h1>

      <button
        onClick={startInterview}
        disabled={status.value === "connected"}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        {status.value === "connected"
          ? "Interview Running"
          : "Start Interview"}
      </button>

      <p style={{ marginTop: 20 }}>
        Status: <b>{status.value}</b>
      </p>

      <p>
        Allow microphone access when prompted.
        <br />
        The interviewer will speak first.
      </p>
    </main>
  );
}

export default function Home() {
  return (
    <VoiceProvider>
      <InterviewUI />
    </VoiceProvider>
  );
}
