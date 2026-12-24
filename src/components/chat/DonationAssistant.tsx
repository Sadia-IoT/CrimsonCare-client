"use client";

import { useState, type FormEvent } from "react";
import { apiPost, getApiErrorMessage } from "@/services/api";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

interface ChatAnswer {
  answer: string;
}

const suggestedQuestions = [
  "How can I prepare to donate?",
  "What should I do after donating?",
];

export function DonationAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function askQuestion(text: string) {
    const trimmedQuestion = text.trim();
    if (!trimmedQuestion || loading) return;

    setQuestion("");
    setError(null);
    setLoading(true);
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", content: trimmedQuestion },
    ]);

    try {
      const response = await apiPost<ChatAnswer>("/chatbot", {
        question: trimmedQuestion,
      });
      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: "assistant", content: response.data.answer },
      ]);
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setLoading(false);
    }
  }

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void askQuestion(question);
  }

  return (
    <div className="donation-assistant">
      {open && (
        <section aria-label="Blood donation information assistant" className="assistant-panel">
          <header className="assistant-header">
            <div>
              <p className="assistant-kicker">CrimsonCare guide</p>
              <h2>Blood donation questions</h2>
            </div>
            <button
              aria-label="Close assistant"
              className="assistant-close"
              onClick={() => setOpen(false)}
              type="button"
            >
              ×
            </button>
          </header>
          <div aria-live="polite" className="assistant-conversation">
            {messages.length === 0 && (
              <div className="assistant-welcome">
                <p>
                  Ask a general question about preparation, the donation
                  process, or aftercare.
                </p>
                <div className="assistant-suggestions">
                  {suggestedQuestions.map((suggestion) => (
                    <button
                      disabled={loading}
                      key={suggestion}
                      onClick={() => void askQuestion(suggestion)}
                      type="button"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((message) => (
              <p
                className={`assistant-message assistant-message-${message.role}`}
                key={message.id}
              >
                {message.content}
              </p>
            ))}
            {loading && (
              <p className="assistant-status" role="status">
                Preparing an answer…
              </p>
            )}
            {error && (
              <p className="assistant-error" role="alert">
                {error}
              </p>
            )}
          </div>
          <form className="assistant-form" onSubmit={submitQuestion}>
            <label className="visually-hidden" htmlFor="assistant-question">
              Ask a blood donation question
            </label>
            <input
              autoComplete="off"
              id="assistant-question"
              maxLength={1000}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Type a general question"
              value={question}
            />
            <button
              aria-label="Send question"
              className="button button-primary"
              disabled={loading || question.trim().length === 0}
              type="submit"
            >
              Send
            </button>
          </form>
          <p className="assistant-disclaimer">
            General information only, not medical advice. This assistant
            cannot diagnose or determine personal eligibility. For health
            concerns, contact a qualified healthcare professional or blood
            center. Don’t include personal or sensitive information.
          </p>
        </section>
      )}
      <button
        aria-expanded={open}
        aria-label={open ? "Close blood donation assistant" : "Open blood donation assistant"}
        className="assistant-launcher"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        {open ? "Close" : "Ask a question"}
      </button>
    </div>
  );
}
