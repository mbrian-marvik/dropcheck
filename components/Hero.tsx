"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

function MonitorPulse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas display size
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const midY = H / 2;
    let x = 0;
    let animId: number;

    // ECG waveform coordinates, normalized to [0,1] x-axis and [-1,1] y-axis
    // One cycle: flat → small dip → sharp spike → return → flat
    const waveform = [
      [0.00,  0.00],
      [0.10,  0.00],
      [0.14, -0.12],
      [0.18,  0.00],
      [0.22,  0.00],
      [0.30,  0.90],  // R spike
      [0.34, -0.40],  // S trough
      [0.40,  0.00],
      [0.50,  0.18],  // T wave
      [0.62,  0.00],
      [1.00,  0.00],
    ] as const;

    const CYCLE_WIDTH = Math.round(W * 0.6); // one full cycle spans 60% of canvas width
    const AMPLITUDE = (H / 2) * 0.72;
    const SPEED = 2.2; // px per frame
    const TRACE_COLOR = "#EE4266"; // accent / ammonia-spike red
    const TRACE_LEN = Math.round(W * 1.2); // how many px of history to keep visible

    const points: { x: number; y: number }[] = [];

    function getYForX(cycleX: number): number {
      // cycleX is position within a cycle [0, CYCLE_WIDTH)
      const t = cycleX / CYCLE_WIDTH; // [0, 1)
      // find segment
      for (let i = 0; i < waveform.length - 1; i++) {
        const [x0, y0] = waveform[i];
        const [x1, y1] = waveform[i + 1];
        if (t >= x0 && t <= x1) {
          const frac = x1 === x0 ? 0 : (t - x0) / (x1 - x0);
          return midY - (y0 + (y1 - y0) * frac) * AMPLITUDE;
        }
      }
      return midY;
    }

    function draw() {
      ctx!.clearRect(0, 0, W, H);

      // Subtle grid lines (clinical feel)
      ctx!.strokeStyle = "rgba(240,244,248,0.04)";
      ctx!.lineWidth = 1;
      const gridCols = 8;
      const gridRows = 4;
      for (let c = 1; c < gridCols; c++) {
        ctx!.beginPath();
        ctx!.moveTo((W / gridCols) * c, 0);
        ctx!.lineTo((W / gridCols) * c, H);
        ctx!.stroke();
      }
      for (let r = 1; r < gridRows; r++) {
        ctx!.beginPath();
        ctx!.moveTo(0, (H / gridRows) * r);
        ctx!.lineTo(W, (H / gridRows) * r);
        ctx!.stroke();
      }

      // Draw waveform trace
      if (points.length > 1) {
        // Gradient fade: older points fade out
        const grad = ctx!.createLinearGradient(
          points[0].x, 0,
          points[points.length - 1].x, 0
        );
        grad.addColorStop(0, "rgba(238,66,102,0)");
        grad.addColorStop(0.35, "rgba(238,66,102,0.25)");
        grad.addColorStop(1, TRACE_COLOR);

        ctx!.beginPath();
        ctx!.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          ctx!.lineTo(points[i].x, points[i].y);
        }
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 2;
        ctx!.lineJoin = "round";
        ctx!.shadowColor = TRACE_COLOR;
        ctx!.shadowBlur = 8;
        ctx!.stroke();
        ctx!.shadowBlur = 0;

        // Leading dot (bright)
        const last = points[points.length - 1];
        ctx!.beginPath();
        ctx!.arc(last.x, last.y, 3, 0, Math.PI * 2);
        ctx!.fillStyle = TRACE_COLOR;
        ctx!.shadowColor = TRACE_COLOR;
        ctx!.shadowBlur = 12;
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }

      // Advance
      const cycleX = x % CYCLE_WIDTH;
      const y = getYForX(cycleX);
      points.push({ x, y });

      // Trim old points outside the visible trace window
      while (points.length > 0 && points[0].x < x - TRACE_LEN) {
        points.shift();
      }

      x += SPEED;
      // Scroll: shift all points left so the trace always ends near the right edge
      const shift = x - W * 0.85;
      if (shift > 0) {
        for (const p of points) {
          p.x -= shift;
        }
        x -= shift;
      }

      animId = requestAnimationFrame(draw);
    }

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-24 opacity-80"
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Background radial glow — clinical diagnostic feel */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(238,66,102,0.07) 0%, rgba(10,22,40,0) 70%)",
        }}
      />

      {/* Status badge */}
      <div className="relative mb-8 flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: "#EE4266" }}
          />
          <span
            className="relative inline-flex rounded-full h-2.5 w-2.5"
            style={{ backgroundColor: "#EE4266" }}
          />
        </span>
        <span
          className="text-xs tracking-widest uppercase font-[family-name:var(--font-heading)]"
          style={{ color: "#EE4266" }}
        >
          Triage channel live
        </span>
      </div>

      {/* Primary headline */}
      <h1
        id="hero-headline"
        className="relative text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-center max-w-4xl mb-6 font-[family-name:var(--font-heading)]"
        style={{ color: "#F0F4F8" }}
      >
        Real-time triage and life support{" "}
        <br className="hidden sm:block" />
        for your glass box.
      </h1>

      {/* Sub-headline — clinical, zero fluff */}
      <p
        className="relative text-base sm:text-lg md:text-xl text-center max-w-2xl mb-10 leading-relaxed"
        style={{ color: "rgba(240,244,248,0.65)", fontFamily: "var(--font-body)" }}
      >
        Your fish is sick. Legacy forums take{" "}
        <span style={{ color: "#FFD23F" }} className="font-semibold">
          48 hours
        </span>{" "}
        to reply.
        <br className="hidden sm:block" />
        We give you sub-15 minute triage from people who know water chemistry.
      </p>

      {/* CTA buttons */}
      <div className="relative flex flex-col sm:flex-row gap-4 mb-14">
        {/* Primary CTA */}
        <Link
          href="#triage-demo"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded font-bold text-sm font-[family-name:var(--font-heading)] text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
          style={{ backgroundColor: "#EE4266" }}
        >
          {/* Alert icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 1L15 14H1L8 1Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="8" y1="6" x2="8" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="12" r="0.75" fill="currentColor" />
          </svg>
          Ping #health-emergencies
        </Link>

        {/* Secondary CTA */}
        <Link
          href="#pricing"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded font-bold text-sm font-[family-name:var(--font-heading)] transition-all duration-150 hover:bg-foreground/5 active:scale-[0.98]"
          style={{
            color: "#F0F4F8",
            border: "1px solid rgba(240,244,248,0.25)",
          }}
        >
          See Pricing
        </Link>
      </div>

      {/* ECG monitor strip */}
      <div
        className="relative w-full max-w-2xl rounded-lg overflow-hidden"
        style={{
          backgroundColor: "rgba(10,22,40,0.8)",
          border: "1px solid rgba(238,66,102,0.2)",
        }}
      >
        {/* Monitor header bar */}
        <div
          className="flex items-center justify-between px-4 py-2 border-b"
          style={{ borderColor: "rgba(238,66,102,0.15)" }}
        >
          <span
            className="text-xs font-[family-name:var(--font-heading)] tracking-wider"
            style={{ color: "rgba(238,66,102,0.9)" }}
          >
            TANK-01 / NH3
          </span>
          <span
            className="text-xs font-[family-name:var(--font-heading)]"
            style={{ color: "rgba(240,244,248,0.35)" }}
          >
            MONITORING
          </span>
        </div>
        <MonitorPulse />
        {/* Reading overlay */}
        <div
          className="flex items-center justify-between px-4 py-2 border-t"
          style={{ borderColor: "rgba(238,66,102,0.15)" }}
        >
          <span
            className="text-xs font-[family-name:var(--font-heading)]"
            style={{ color: "rgba(240,244,248,0.35)" }}
          >
            AMMONIA
          </span>
          <span
            className="text-xs font-bold font-[family-name:var(--font-heading)]"
            style={{ color: "#EE4266" }}
          >
            4.0 ppm &nbsp;&#9650; CRITICAL
          </span>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="absolute bottom-6 flex flex-col items-center gap-1.5 opacity-30"
        aria-hidden="true"
      >
        <span className="text-xs font-[family-name:var(--font-heading)] tracking-widest uppercase" style={{ color: "#F0F4F8" }}>
          scroll
        </span>
        <div className="flex flex-col gap-0.5">
          <span
            className="block w-0.5 h-3 mx-auto rounded"
            style={{
              background: "linear-gradient(to bottom, #F0F4F8, transparent)",
              animation: "scrollHint 1.4s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollHint {
          0%, 100% { transform: translateY(-2px); opacity: 0.4; }
          50% { transform: translateY(4px); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
