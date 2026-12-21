"use client";

import { useEffect, useState } from "react";
import { Calendar, Check, MessageSquare, Phone } from "./icons";

type Line = { who: "agent" | "caller" | "tool"; text: string };

const SCRIPT: Line[] = [
  { who: "agent", text: "Thanks for calling Bright Smile Dental, this is Ava. How can I help?" },
  { who: "caller", text: "Hi, I chipped a tooth. Can I get in this week?" },
  { who: "tool", text: "Checked the calendar" },
  { who: "agent", text: "I'm sorry! I have tomorrow at 9 AM or Tuesday at 2:30 PM. Which works?" },
  { who: "caller", text: "Tuesday at 2:30, please. I'm Emily Johnson." },
  { who: "tool", text: "Booked after read-back" },
];

const BOOKED_AT = SCRIPT.findIndex((l) => l.text.startsWith("Booked")) + 1;
const BARS = [0.45, 0.8, 0.6, 1, 0.7, 0.9, 0.5, 0.75, 0.55, 0.85, 0.4, 0.65];

export function LiveCall({ className = "" }: { className?: string }) {
  const [step, setStep] = useState(1);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      at(0, () => {
        setStep(SCRIPT.length);
        setDone(true);
      });
      return () => timers.forEach(clearTimeout);
    }

    at(0, () => {
      setStep(1);
      setTyping(false);
      setDone(false);
    });
    let t = 600;
    for (let i = 1; i < SCRIPT.length; i++) {
      const line = SCRIPT[i];
      if (line.who === "agent") {
        at(t, () => setTyping(true));
        t += 1300;
        at(t, () => {
          setTyping(false);
          setStep(i + 1);
        });
        t += 900;
      } else {
        t += line.who === "tool" ? 500 : 1100;
        at(t, () => setStep(i + 1));
      }
    }
    at(t + 700, () => setDone(true));
    at(t + 5200, () => setCycle((c) => c + 1));
    return () => timers.forEach(clearTimeout);
  }, [cycle]);

  const visible = SCRIPT.slice(0, step);
  const booked = step >= BOOKED_AT;
  const speaking = typing || step === 1;

  return (
    <figure className={`relative ${className}`} aria-label="Example call: an AI receptionist books a dental appointment">
      <ol className="sr-only">
        {SCRIPT.map((l) => (
          <li key={l.text}>
            {l.who === "agent" ? "Ava (AI): " : l.who === "caller" ? "Caller: " : "Action: "}
            {l.text}
          </li>
        ))}
      </ol>

      <div className="relative">
        <div aria-hidden className="card gradient-border overflow-hidden">
          <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
              <span className="pulse-ring absolute inset-0 rounded-full bg-indigo-500/60" />
              <Phone className="relative h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm font-semibold text-fg">
                Ava · AI receptionist
                <span className="flex h-3.5 items-end gap-[2px]">
                  {BARS.slice(0, 6).map((h, i) => (
                    <span
                      key={i}
                      className={`w-[2px] rounded-full bg-brand ${speaking ? "wave-bar" : ""}`}
                      style={{ height: `${h * 100}%`, animationDelay: `${i * 90}ms`, opacity: speaking ? 1 : 0.35 }}
                    />
                  ))}
                </span>
              </p>
              <p className="truncate text-xs text-subtle">Bright Smile Dental · 9:42 PM · office closed</p>
            </div>
            <span className="ml-auto flex items-center gap-1.5 rounded-full border border-money/25 bg-money/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-money">
              <span className="h-1.5 w-1.5 rounded-full bg-money" /> LIVE
            </span>
          </div>

          <div className="flex h-[318px] flex-col justify-end gap-2.5 overflow-hidden px-4 py-4">
            {visible.map((line) =>
              line.who === "tool" ? (
                <div key={line.text} className="bubble-in flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-money/25 bg-money/10 px-2.5 py-1 text-[11px] font-semibold text-money">
                    <Check className="h-3 w-3" /> {line.text}
                  </span>
                </div>
              ) : (
                <div key={line.text} className={`bubble-in flex ${line.who === "caller" ? "justify-end" : ""}`}>
                  <p
                    className={
                      line.who === "caller"
                        ? "max-w-[82%] rounded-2xl rounded-br-md bg-gradient-to-br from-indigo-500 to-violet-600 px-3.5 py-2 text-[13px] leading-snug text-white shadow-lg shadow-indigo-900/40"
                        : "max-w-[82%] rounded-2xl rounded-bl-md border border-white/[0.06] bg-white/[0.06] px-3.5 py-2 text-[13px] leading-snug text-fg"
                    }
                  >
                    {line.text}
                  </p>
                </div>
              ),
            )}
            {typing && (
              <div className="bubble-in flex">
                <span className="flex gap-1 rounded-2xl rounded-bl-md border border-white/[0.06] bg-white/[0.06] px-3.5 py-3">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-white/[0.06] bg-white/[0.02] p-3 text-[13px]">
            <div
              className={`rounded-xl border px-3 py-2 transition-all duration-500 ${booked ? "border-brand/40 bg-brand/10" : "border-white/[0.06] bg-white/[0.02]"}`}
            >
              <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-subtle">
                <Calendar className="h-3 w-3" /> Calendar
              </p>
              <p className={`font-semibold ${booked ? "text-brand-ink" : "text-subtle"}`}>
                {booked ? "Tue 2:30 PM · Emily J." : "Tue 2:30 PM · open"}
              </p>
            </div>
            <div
              className={`rounded-xl border px-3 py-2 transition-all duration-500 ${done ? "border-money/40 bg-money/10" : "border-white/[0.06] bg-white/[0.02]"}`}
            >
              <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-subtle">
                <MessageSquare className="h-3 w-3" /> SMS
              </p>
              <p className={`font-semibold ${done ? "text-money" : "text-subtle"}`}>{done ? "Confirmation sent" : "Waiting"}</p>
            </div>
          </div>
        </div>

        <div
          aria-hidden
          className={`glass absolute -bottom-7 -left-3 rounded-2xl bg-[#0f1118]/95 px-4 py-2.5 shadow-2xl shadow-black/60 transition-all duration-500 sm:-left-8 ${done ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
        >
          <p className="text-[11px] text-subtle">Booked while the office was closed</p>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-money">
            <Check className="h-3.5 w-3.5" /> New patient · Tue 2:30 PM
          </p>
        </div>
      </div>

      <figcaption className="mt-14 text-center text-[11px] text-subtle">Illustration of the FrontDesk AI demo flow</figcaption>
    </figure>
  );
}
