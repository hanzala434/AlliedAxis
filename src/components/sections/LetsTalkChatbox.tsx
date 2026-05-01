"use client";

import { FormEvent, useState } from "react";

const OPEN_CHAT_EVENT = "alliedaxis:open-chat-widget";

export default function LetsTalkChatbox() {
  const [value, setValue] = useState("");

  const submitToWidget = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = value.trim();
    if (!message) return;

    window.dispatchEvent(
      new CustomEvent(OPEN_CHAT_EVENT, {
        detail: { message },
      }),
    );
    setValue("");
  };

  return (
    <div className="lets-talk-chatbox" fade-up="true" aria-label="AI chat interface preview">
      <div className="lets-talk-chatbox__header">AI Customer Support / Chatbot.</div>
      <div className="lets-talk-chatbox__panel">
        <div className="lets-talk-chatbox__body">
          <p className="lets-talk-chatbox__message">Hi 👋 How can I help you today?</p>
        </div>
        <div className="lets-talk-chatbox__footer">
          <form className="lets-talk-chatbox__input-wrap" onSubmit={submitToWidget}>
            <input
              type="text"
              className="lets-talk-chatbox__input"
              placeholder="Type your message..."
              autoComplete="off"
              aria-label="Your message"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <button type="submit" className="lets-talk-chatbox__send" aria-label="Send message">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
