"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const OPEN_CHAT_EVENT = "alliedaxis:open-chat-widget";
const MAX_CHAT_HISTORY = 15;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [composerValue, setComposerValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "Hi 👋 How can I help you today?" },
  ]);
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const submitComposer = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const message = composerValue.trim();
    if (!message) return;

    const priorHistory = messages.slice(-MAX_CHAT_HISTORY);
    const userMessage: ChatMessage = { role: "user", content: message };

    setMessages((prev) => [...prev, userMessage].slice(-MAX_CHAT_HISTORY));
    setComposerValue("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: priorHistory,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { reply?: string; error?: string };
      const reply = data.reply;
      if (!response.ok || !reply) {
        setMessages((prev) =>
          (
            [
              ...prev,
              {
                role: "assistant" as const,
                content:
                  data.error ??
                  "I can only help with AlliedAxis services and contact guidance right now.",
              },
            ] satisfies ChatMessage[]
          ).slice(-MAX_CHAT_HISTORY),
        );
        return;
      }

      setMessages((prev) =>
        ([...prev, { role: "assistant" as const, content: reply }] satisfies ChatMessage[]).slice(
          -MAX_CHAT_HISTORY,
        ),
      );
    } catch {
      setMessages((prev) =>
        (
          [
            ...prev,
            {
              role: "assistant" as const,
              content: "I’m unable to respond at the moment. Please try again in a moment.",
            },
          ] satisfies ChatMessage[]
        ).slice(-MAX_CHAT_HISTORY),
      );
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    const onOpenChat = (event: Event) => {
      const customEvent = event as CustomEvent<{ message?: string }>;
      const messageFromSection = customEvent.detail?.message ?? "";
      setIsOpen(true);
      setComposerValue(messageFromSection);
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpenChat as EventListener);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenChat as EventListener);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const el = bodyRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [isOpen, messages, isSending]);

  return (
    <div className={`chat-widget${isOpen ? " is-open" : ""}`} aria-live="polite">
      {isOpen && (
        <section className="chat-widget__panel" aria-label="Chat assistant">
          <div className="chat-widget__header">
            <p className="chat-widget__title">AI Chat Assistant</p>
          </div>

          <div className="chat-widget__body" ref={bodyRef}>
            <div className="chat-widget__messages">
              {messages.map((chat, index) => (
                <div
                  key={`${chat.role}-${index}`}
                  className={`chat-widget__row chat-widget__row--${chat.role}`}
                >
                  <div className={`chat-widget__bubble chat-widget__bubble--${chat.role}`}>
                    <span className="chat-widget__bubble-meta">
                      {chat.role === "user" ? "You" : "Assistant"}
                    </span>
                    <p className="chat-widget__bubble-text">{chat.content}</p>
                  </div>
                </div>
              ))}
              {isSending && (
                <div className="chat-widget__row chat-widget__row--assistant">
                  <div className="chat-widget__bubble chat-widget__bubble--assistant chat-widget__bubble--typing">
                    <span className="chat-widget__bubble-meta">Assistant</span>
                    <p className="chat-widget__bubble-text chat-widget__typing-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </p>
                    <span className="chat-widget__sr-only">Assistant is typing</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="chat-widget__composer">
            <form className="chat-widget__input-wrap" onSubmit={submitComposer}>
              <input
                type="text"
                className="chat-widget__input"
                placeholder="Type your message..."
                autoComplete="off"
                aria-label="Type your message"
                value={composerValue}
                onChange={(event) => setComposerValue(event.target.value)}
                ref={inputRef}
                disabled={isSending}
              />
              <button
                type="submit"
                className="chat-widget__send"
                aria-label="Send message"
                disabled={isSending}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </form>
          </div>
        </section>
      )}

      <button
        type="button"
        className="chat-widget__fab"
        aria-label={isOpen ? "Close chat widget" : "Open chat widget"}
        onClick={() => setIsOpen((v) => !v)}
      >
        <span
          className={`chat-widget__fab-icon chat-widget__fab-icon-message${isOpen ? " is-hidden" : ""}`}
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          </svg>
        </span>
        <span
          className={`chat-widget__fab-icon chat-widget__fab-icon-chevron${isOpen ? " is-visible" : ""}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
