"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { barbershop } from "@/lib/barbershop";

type BookingDetails = {
  name: string;
  service: string;
  when: string;
  phone: string;
};

type ReceptionistMessage = UIMessage<
  never,
  {
    booking: BookingDetails;
    mode: { mode: "live" | "fallback" };
  }
>;

const chips = [
  { label: "Prices", text: "What are your prices?" },
  { label: "Book a cut", text: "I'd like to book a cut." },
  { label: "Hours", text: "What are your hours?" },
];

function messageText(message: ReceptionistMessage) {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}

function bookingFromMessage(message: ReceptionistMessage): BookingDetails | null {
  for (const part of message.parts) {
    if (part.type === "data-booking") {
      return part.data;
    }
    if (
      part.type === "tool-confirmBooking" &&
      "output" in part &&
      part.output &&
      typeof part.output === "object"
    ) {
      const output = part.output as BookingDetails;
      if (output.name && output.service && output.when && output.phone) {
        return output;
      }
    }
  }
  return null;
}

export function FreshCutzReceptionist() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status } = useChat<ReceptionistMessage>({
    transport: new DefaultChatTransport({
      api: "/api/demo/barbershop/chat",
    }),
  });

  const busy = status === "submitted" || status === "streaming";
  const booking = useMemo(() => {
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const found = bookingFromMessage(messages[index]);
      if (found) return found;
    }
    return null;
  }, [messages]);

  useEffect(() => {
    scroller.current?.scrollTo({
      top: scroller.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, busy, booking, open]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    void sendMessage({ text: trimmed });
    setInput("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    send(input);
  }

  return (
    <>
      <button
        type="button"
        className="fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#c4a574] text-[#1a140f] shadow-lg"
        aria-expanded={open}
        aria-controls="fresh-cutz-chat"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close chat" : "Open chat"}</span>
        <span aria-hidden="true" className="text-2xl">
          {open ? "×" : "💬"}
        </span>
      </button>

      {open ? (
        <section
          id="fresh-cutz-chat"
          className="receptionist-panel fixed right-3 bottom-20 z-50 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#1b1612] text-[#f6efe4] shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <p className="text-sm font-semibold">Fresh Cutz front desk</p>
              <p className="text-xs text-[#f6efe4]/60">Usually replies in a few seconds</p>
            </div>
            <span className="rounded-full bg-[#c4a574]/20 px-2 py-1 text-[0.65rem] font-semibold tracking-wide text-[#c4a574] uppercase">
              Demo
            </span>
          </header>

          <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-white/8 px-3 py-2 text-sm leading-6">
              Hey, I&apos;m the front desk at Fresh Cutz. Ask about prices, hours,
              walk-ins, or book a chair.
            </div>
            {messages.length === 0 ? (
              <div className="flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    className="rounded-full border border-[#c4a574]/40 bg-[#c4a574]/10 px-3 py-1.5 text-xs font-semibold text-[#c4a574]"
                    onClick={() => send(chip.text)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            ) : null}

            {messages.map((message) => {
              const text = messageText(message);
              if (!text) return null;
              const mine = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-6 ${
                    mine
                      ? "ml-auto rounded-tr-md bg-[#c4a574] text-[#1a140f]"
                      : "rounded-tl-md bg-white/8"
                  }`}
                >
                  {text}
                </div>
              );
            })}

            {busy ? (
              <div className="flex w-16 items-center gap-1 rounded-2xl bg-white/8 px-3 py-3" aria-live="polite">
                <span className="receptionist-dot h-1.5 w-1.5 rounded-full bg-[#c4a574]" />
                <span
                  className="receptionist-dot h-1.5 w-1.5 rounded-full bg-[#c4a574]"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="receptionist-dot h-1.5 w-1.5 rounded-full bg-[#c4a574]"
                  style={{ animationDelay: "240ms" }}
                />
                <span className="sr-only">Receptionist is typing</span>
              </div>
            ) : null}

            {booking ? (
              <div className="rounded-2xl border border-[#c4a574]/30 bg-[#241c16] p-3">
                <p className="text-xs font-semibold tracking-wide text-[#c4a574] uppercase">
                  Booking summary
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>Name: {booking.name}</li>
                  <li>Service: {booking.service}</li>
                  <li>When: {booking.when}</li>
                  <li>Phone: {booking.phone}</li>
                </ul>
                <div className="mt-3 rounded-xl bg-black/30 p-3">
                  <p className="text-[0.7rem] font-semibold tracking-wide text-[#c4a574] uppercase">
                    Owner gets notified by text
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#f6efe4]/80">
                    Fresh Cutz: New request — {booking.name}, {booking.service},{" "}
                    {booking.when}. Call back at {booking.phone}. Preview only;
                    no text was sent.
                  </p>
                  <p className="mt-2 text-xs text-[#f6efe4]/50">
                    Shop line {barbershop.phoneDisplay}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          <form className="border-t border-white/10 p-3" onSubmit={onSubmit}>
            <div className="flex gap-2">
              <input
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-[#120e0b] px-4 py-3 text-sm"
                value={input}
                placeholder="Ask about a fade or book a time"
                onChange={(event) => setInput(event.target.value)}
                disabled={busy}
              />
              <button
                type="submit"
                className="rounded-full bg-[#c4a574] px-4 py-3 text-sm font-semibold text-[#1a140f] disabled:opacity-50"
                disabled={busy || !input.trim()}
              >
                Send
              </button>
            </div>
          </form>
        </section>
      ) : null}
    </>
  );
}
