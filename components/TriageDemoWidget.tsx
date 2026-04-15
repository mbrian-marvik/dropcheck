"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type MessageKind = "user" | "system" | "iot" | "responder" | "timestamp";

interface IoTParam {
  label: string;
  symbol: string;
  value: string;
  unit: string;
  status: "CRITICAL" | "ELEVATED" | "NORMAL";
}

interface ChatMessage {
  id: number;
  kind: MessageKind;
  text?: string;
  params?: IoTParam[];
}

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const IOT_PARAMS: IoTParam[] = [
  { symbol: "NH3", label: "Ammonia",  value: "4.0", unit: "ppm", status: "CRITICAL"  },
  { symbol: "NO2", label: "Nitrite",  value: "0.5", unit: "ppm", status: "ELEVATED"  },
  { symbol: "pH",  label: "pH",       value: "7.8", unit: "",    status: "NORMAL"     },
  { symbol: "°F",  label: "Temp",     value: "76",  unit: "°F",  status: "NORMAL"     },
];

const MESSAGES: ChatMessage[] = [
  {
    id: 1,
    kind: "user",
    text: "My goldfish is floating sideways and gasping. Ammonia test strip looks dark. Help!",
  },
  {
    id: 2,
    kind: "system",
    text: "Dropcheck IoT Sync — pulling parameters from Tank-01 sensor...",
  },
  {
    id: 3,
    kind: "iot",
    params: IOT_PARAMS,
  },
  {
    id: 4,
    kind: "responder",
    text: "Ammonia at 4.0 ppm is toxic. Immediate 50% water change. Add Seachem Prime as emergency binder. Retest in 2 hours. We're monitoring Tank-01.",
  },
  {
    id: 5,
    kind: "timestamp",
    text: "Response time: 47 seconds",
  },
];

// Delay (ms) before each message appears after the previous one
const DELAYS = [800, 1200, 2000, 2800, 1000];

// ---------------------------------------------------------------------------
// Status colour helpers
// ---------------------------------------------------------------------------

function statusColor(status: IoTParam["status"]): string {
  if (status === "CRITICAL") return "#EE4266";
  if (status === "ELEVATED") return "#FFD23F";
  return "#4ADE80"; // green-400 — NORMAL
}

// ---------------------------------------------------------------------------
// IoT data card — values count-up on mount
// ---------------------------------------------------------------------------

function IoTCard({ params }: { params: IoTParam[] }) {
  const [displayed, setDisplayed] = useState<string[]>(params.map(() => "0"));

  useEffect(() => {
    // Animate each numeric value counting up over ~600 ms
    const steps = 20;
    const interval = 30;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      const progress = step / steps;
      setDisplayed(
        params.map((p) => {
          const target = parseFloat(p.value);
          if (isNaN(target)) return p.value;
          const current = target * Math.min(progress, 1);
          // Preserve decimal places from original value
          const decimals = p.value.includes(".") ? p.value.split(".")[1].length : 0;
          return current.toFixed(decimals);
        })
      );
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [params]);

  return (
    <div
      className="rounded-lg overflow-hidden text-sm w-full max-w-xs"
      style={{ backgroundColor: "#06101E", border: "1px solid rgba(240,244,248,0.08)" }}
    >
      {/* Card header */}
      <div
        className="flex items-center gap-2 px-3 py-2 border-b"
        style={{ borderColor: "rgba(240,244,248,0.08)" }}
      >
        {/* Pulse dot */}
        <span className="relative flex h-2 w-2 shrink-0">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: "#4ADE80" }}
          />
          <span
            className="relative inline-flex rounded-full h-2 w-2"
            style={{ backgroundColor: "#4ADE80" }}
          />
        </span>
        <span
          className="font-[family-name:var(--font-heading)] text-xs tracking-wider"
          style={{ color: "rgba(240,244,248,0.55)" }}
        >
          TANK-01 &nbsp;/&nbsp; LIVE TELEMETRY
        </span>
      </div>

      {/* Parameter rows */}
      <div className="divide-y" style={{ borderColor: "rgba(240,244,248,0.05)" }}>
        {params.map((p, i) => (
          <div
            key={p.symbol}
            className="flex items-center justify-between px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <span
                className="font-[family-name:var(--font-heading)] text-xs w-8"
                style={{ color: "rgba(240,244,248,0.4)" }}
              >
                {p.symbol}
              </span>
              <span style={{ color: "rgba(240,244,248,0.65)", fontSize: "0.75rem" }}>
                {p.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="font-[family-name:var(--font-heading)] font-bold text-sm tabular-nums"
                style={{ color: statusColor(p.status) }}
              >
                {displayed[i]}
                {p.unit && p.unit !== "°F" ? ` ${p.unit}` : p.unit}
              </span>
              <span
                className="text-xs px-1.5 py-0.5 rounded font-[family-name:var(--font-heading)] tracking-wide"
                style={{
                  backgroundColor: `${statusColor(p.status)}18`,
                  color: statusColor(p.status),
                  fontSize: "0.65rem",
                }}
              >
                {p.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Typing indicator bubble
// ---------------------------------------------------------------------------

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-3 py-2.5 rounded-2xl rounded-bl-sm w-fit" style={{ backgroundColor: "#0F1D33" }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="block w-1.5 h-1.5 rounded-full"
          style={{
            backgroundColor: "rgba(240,244,248,0.4)",
            animation: `typingBounce 1.2s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Individual message renderers
// ---------------------------------------------------------------------------

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div
        className="max-w-[78%] sm:max-w-[65%] px-4 py-2.5 rounded-2xl rounded-br-sm text-sm leading-relaxed"
        style={{
          backgroundColor: "#FF6B35",
          color: "#fff",
          fontFamily: "var(--font-body)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function SystemBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-start">
      <div
        className="flex items-start gap-2 max-w-[78%] sm:max-w-[70%]"
      >
        {/* Bot avatar */}
        <div
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5"
          style={{ backgroundColor: "#1A2E4A" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5.5" stroke="#4ADE80" strokeWidth="1.2" />
            <path d="M7 4.5V7.5L9 9" stroke="#4ADE80" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
        <div
          className="px-3 py-2.5 rounded-2xl rounded-bl-sm text-xs leading-relaxed font-[family-name:var(--font-heading)] tracking-wide"
          style={{
            backgroundColor: "#0F1D33",
            color: "rgba(240,244,248,0.55)",
            border: "1px solid rgba(74,222,128,0.15)",
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
}

function IoTBubble({ params }: { params: IoTParam[] }) {
  return (
    <div className="flex justify-start">
      <div className="flex items-start gap-2 w-full max-w-xs">
        {/* Bot avatar */}
        <div
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5"
          style={{ backgroundColor: "#1A2E4A" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5.5" stroke="#4ADE80" strokeWidth="1.2" />
            <path d="M7 4.5V7.5L9 9" stroke="#4ADE80" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
        <IoTCard params={params} />
      </div>
    </div>
  );
}

function ResponderBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-start">
      <div className="flex items-start gap-2 max-w-[80%] sm:max-w-[68%]">
        {/* Expert avatar */}
        <div
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5 font-bold text-xs font-[family-name:var(--font-heading)]"
          style={{ backgroundColor: "#FF6B35", color: "#fff" }}
        >
          DC
        </div>
        <div
          className="px-4 py-2.5 rounded-2xl rounded-bl-sm text-sm leading-relaxed"
          style={{
            backgroundColor: "#0F1D33",
            color: "#F0F4F8",
            fontFamily: "var(--font-body)",
            border: "1px solid rgba(255,107,53,0.2)",
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
}

function TimestampBadge({ text }: { text: string }) {
  return (
    <div className="flex justify-center">
      <div
        className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-[family-name:var(--font-heading)] tracking-wide"
        style={{
          backgroundColor: "rgba(74,222,128,0.08)",
          color: "#4ADE80",
          border: "1px solid rgba(74,222,128,0.2)",
        }}
      >
        {/* Checkmark icon */}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M2 5L4 7L8 3" stroke="#4ADE80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {text}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main widget
// ---------------------------------------------------------------------------

export default function TriageDemoWidget() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [showTyping, setShowTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const [showCTA, setShowCTA] = useState(false);

  // Start the animation sequence once the widget enters the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  // Chain messages in sequence once started
  useEffect(() => {
    if (!started) return;

    let timeoutIds: ReturnType<typeof setTimeout>[] = [];
    let elapsed = 0;

    MESSAGES.forEach((msg, i) => {
      // Show typing indicator before each message (except timestamp)
      if (msg.kind !== "timestamp") {
        const typingDelay = elapsed;
        elapsed += 700;
        const revealDelay = elapsed;
        elapsed += DELAYS[i];

        const t1 = setTimeout(() => setShowTyping(true), typingDelay);
        const t2 = setTimeout(() => {
          setShowTyping(false);
          setVisibleCount(i + 1);
        }, revealDelay);

        timeoutIds.push(t1, t2);
      } else {
        elapsed += DELAYS[i];
        const t = setTimeout(() => {
          setVisibleCount(i + 1);
        }, elapsed);
        timeoutIds.push(t);
      }
    });

    // Show CTA after all messages
    const ctaTimeout = setTimeout(() => setShowCTA(true), elapsed + 600);
    timeoutIds.push(ctaTimeout);

    return () => timeoutIds.forEach(clearTimeout);
  }, [started]);

  const visibleMessages = MESSAGES.slice(0, visibleCount);

  return (
    <div ref={sectionRef} className="w-full">
      {/* Chat card */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "#0D1B2E",
          border: "1px solid rgba(240,244,248,0.08)",
          boxShadow: "0 4px 40px rgba(0,0,0,0.4)",
        }}
      >
        {/* Channel header */}
        <div
          className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b"
          style={{ borderColor: "rgba(240,244,248,0.08)", backgroundColor: "#091525" }}
        >
          <div className="flex items-center gap-3">
            {/* Online indicator */}
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: "#4ADE80" }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: "#4ADE80" }}
              />
            </span>
            {/* Channel name */}
            <span
              className="font-[family-name:var(--font-heading)] font-bold text-sm sm:text-base"
              style={{ color: "#F0F4F8" }}
            >
              #health-emergencies
            </span>
          </div>

          {/* Response time badge */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-[family-name:var(--font-heading)] tracking-wide"
            style={{
              backgroundColor: "rgba(74,222,128,0.1)",
              color: "#4ADE80",
              border: "1px solid rgba(74,222,128,0.2)",
            }}
          >
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <circle cx="4" cy="4" r="3" fill="#4ADE80" />
            </svg>
            avg response: &lt;2 min
          </div>
        </div>

        {/* Message list */}
        <div
          className="flex flex-col gap-3 px-4 sm:px-6 py-5 min-h-[320px]"
          aria-live="polite"
          aria-label="Triage conversation demo"
        >
          {visibleMessages.map((msg) => {
            if (msg.kind === "user")
              return <UserBubble key={msg.id} text={msg.text!} />;
            if (msg.kind === "system")
              return <SystemBubble key={msg.id} text={msg.text!} />;
            if (msg.kind === "iot")
              return <IoTBubble key={msg.id} params={msg.params!} />;
            if (msg.kind === "responder")
              return <ResponderBubble key={msg.id} text={msg.text!} />;
            if (msg.kind === "timestamp")
              return <TimestampBadge key={msg.id} text={msg.text!} />;
            return null;
          })}

          {/* Typing indicator */}
          {showTyping && (
            <div className="flex justify-start">
              <TypingIndicator />
            </div>
          )}

          {/* Placeholder text before animation starts */}
          {!started && (
            <p
              className="text-xs font-[family-name:var(--font-heading)] tracking-widest uppercase text-center mt-auto pt-8"
              style={{ color: "rgba(240,244,248,0.15)" }}
            >
              scroll to watch triage unfold
            </p>
          )}
        </div>

        {/* CTA panel */}
        {showCTA && (
          <div
            className="px-4 sm:px-6 py-5 border-t"
            style={{
              borderColor: "rgba(240,244,248,0.08)",
              backgroundColor: "#091525",
            }}
          >
            <p
              className="text-center font-bold text-base sm:text-lg mb-1 font-[family-name:var(--font-heading)]"
              style={{ color: "#F0F4F8" }}
            >
              Get instant triage for YOUR tank.
            </p>
            <p
              className="text-center text-xs mb-4"
              style={{ color: "rgba(240,244,248,0.45)", fontFamily: "var(--font-body)" }}
            >
              Priority pings. Media uploads. Bot integrations.
            </p>
            <div className="flex justify-center">
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-bold text-sm font-[family-name:var(--font-heading)] text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
                style={{ backgroundColor: "#FF6B35" }}
              >
                {/* Flash icon */}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M8.5 1L3 8h4.5L5.5 13L11 6H6.5L8.5 1Z" fill="currentColor" />
                </svg>
                Upgrade to ICU Pro — $15/mo
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Keyframe definitions */}
      <style>{`
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
