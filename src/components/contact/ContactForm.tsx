"use client";

import { useState, FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    setError("");
    setStatus("sending");

    window.setTimeout(() => {
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    }, 600);
  };

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-[#222222] bg-[#111111] p-6 text-center">
        <p className="font-serif text-xl text-[#F5F2EB]">
          Message sent. Our concierge will reply shortly.
        </p>
        <p className="mt-2 text-sm text-[#A8A29E]">
          Private salon inquiries are answered within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#C9A24B]/50 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#C9A24B] uppercase transition-colors hover:bg-[#C9A24B]/10"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-sm border border-[#222222] bg-[#111111] p-5 sm:p-6"
    >
      {/* Hidden honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#F5F2EB] uppercase"
        >
          NAME
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Aarav Singhania"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] placeholder:text-[#6E6A63] focus:border-[#C9A24B] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#F5F2EB] uppercase"
        >
          EMAIL
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="aarav@domain.in"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] placeholder:text-[#6E6A63] focus:border-[#C9A24B] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#F5F2EB] uppercase"
        >
          MESSAGE
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Your timepiece inquiry..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] placeholder:text-[#6E6A63] focus:border-[#C9A24B] focus:outline-none"
        />
      </div>

      {error ? (
        <p role="alert" className="text-xs text-[#E57373]">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#C9A24B] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#D8B45E] disabled:opacity-60"
      >
        {status === "sending" ? "SENDING…" : "SEND MESSAGE"}
      </button>
    </form>
  );
}
