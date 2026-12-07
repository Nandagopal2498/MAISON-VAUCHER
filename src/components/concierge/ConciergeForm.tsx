"use client";

import { useState, FormEvent } from "react";
import { salons } from "@/data/salons";

export function ConciergeForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [salonId, setSalonId] = useState(salons[0]?.id ?? "mumbai");
  const [reference, setReference] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-sm border border-[#222222] bg-[#111111] p-6 text-center">
        <p className="font-serif text-2xl text-[#F5F2EB]">
          Private Viewing Request Received
        </p>
        <p className="mt-2 text-sm text-[#A8A29E]">
          Our senior horological concierge will confirm your salon appointment
          within 2 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setReference("");
            setPreferredDate("");
          }}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#C9A24B]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24B] transition-colors hover:bg-[#C9A24B]/10"
        >
          Request another appointment
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-sm border border-[#222222] bg-[#111111] p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="concierge-name"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB]"
          >
            FULL NAME
          </label>
          <input
            id="concierge-name"
            type="text"
            required
            placeholder="Aarav Singhania"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] placeholder:text-[#6E6A63] focus:border-[#C9A24B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="concierge-phone"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB]"
          >
            PHONE / WHATSAPP
          </label>
          <input
            id="concierge-phone"
            type="tel"
            inputMode="tel"
            required
            placeholder="+91 98201 44510"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] placeholder:text-[#6E6A63] focus:border-[#C9A24B] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="concierge-email"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB]"
          >
            EMAIL
          </label>
          <input
            id="concierge-email"
            type="email"
            required
            placeholder="aarav@domain.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] placeholder:text-[#6E6A63] focus:border-[#C9A24B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="concierge-salon"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB]"
          >
            SALON LOCATION
          </label>
          <select
            id="concierge-salon"
            value={salonId}
            onChange={(e) => setSalonId(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] focus:border-[#C9A24B] focus:outline-none"
          >
            {salons.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label} — {s.address}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="concierge-reference"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB]"
          >
            TIMEPIECE OR REFERENCE (OPTIONAL)
          </label>
          <input
            id="concierge-reference"
            type="text"
            placeholder="e.g. IWC Portugieser IW371605"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] placeholder:text-[#6E6A63] focus:border-[#C9A24B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="concierge-date"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB]"
          >
            PREFERRED DATE
          </label>
          <input
            id="concierge-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2.5 text-base text-[#F5F2EB] focus:border-[#C9A24B] focus:outline-none"
          />
        </div>
      </div>

      {error ? (
        <p role="alert" className="text-xs text-[#E57373]">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#C9A24B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors hover:bg-[#D8B45E]"
      >
        BOOK PRIVATE VIEWING
      </button>
    </form>
  );
}
