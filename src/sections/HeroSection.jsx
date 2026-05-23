"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// Palette: deep charcoal-black base, warm cream text, gold-amber accent.
// Deliberately avoids the clichéd neon-purple-on-black agency look.
// ─────────────────────────────────────────────────────────────────────────────
const T = {
  bg:          "#0C0B09",   // near-black with a warm undertone
  bgCard:      "#131210",   // slightly lifted surface
  bgLine:      "rgba(255,245,220,0.05)",  // warm grid lines
  cream:       "#F5EDD8",   // primary text — warm cream, not stark white
  creamDim:    "rgba(245,237,216,0.52)",
  creamMuted:  "rgba(245,237,216,0.30)",
  gold:        "#C9A55A",   // accent — warm antique gold
  goldDim:     "rgba(201,165,90,0.18)",
  goldBright:  "#E0BE82",
  border:      "rgba(245,237,216,0.08)",
  borderGold:  "rgba(201,165,90,0.28)",
  surface:     "rgba(255,245,220,0.04)",
};

const EASE = [0.16, 1, 0.3, 1];

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES — 4 disciplines, presented as a manifest / ledger, not cards
// ─────────────────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    index: "01",
    name: "Brand Identity Design",
    tags: ["Visual Identity", "Logo Systems", "Brand Strategy"],
  },
  {
    index: "02",
    name: "Graphic Design",
    tags: ["Print", "Editorial", "Digital Campaigns"],
  },
  {
    index: "03",
    name: "Photography & Visual Production",
    tags: ["Studio Shoots", "Art Direction", "Retouching"],
  },
  {
    index: "04",
    name: "Merchandise & Product Branding",
    tags: ["Apparel", "Packaging", "Branded Goods"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// GRAIN — warm-toned noise texture
// ─────────────────────────────────────────────────────────────────────────────
function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 mix-blend-soft-light"
      style={{
        opacity: 0.55,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
        backgroundSize: "220px",
      }}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GRID BACKGROUND — geometric crosshatch, luxury editorial texture
// ─────────────────────────────────────────────────────────────────────────────
function GeometricGrid() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base */}
      <div className="absolute inset-0" style={{ background: T.bg }} />

      {/* Crosshatch grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(${T.bgLine} 1px, transparent 1px),
            linear-gradient(90deg, ${T.bgLine} 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Diagonal accent lines — top-right corner only */}
      <svg
        className="absolute top-0 right-0 w-[600px] h-[500px] opacity-[0.06]"
        viewBox="0 0 600 500"
        fill="none"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1={600 - i * 60}
            y1={0}
            x2={600}
            y2={i * 60}
            stroke={T.gold}
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Warm radial — top left */}
      <div
        className="absolute top-[-10%] left-[-8%] w-[580px] h-[580px] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(201,165,90,0.055) 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />

      {/* Subtle bottom glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[300px]"
        style={{
          background: `radial-gradient(ellipse at bottom right, rgba(201,165,90,0.04) 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MOUSE PARALLAX
// ─────────────────────────────────────────────────────────────────────────────
function useMouseParallax(factor = 0.012) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });

  useEffect(() => {
    const fn = (e) => {
      mx.set((e.clientX - window.innerWidth  / 2) * factor);
      my.set((e.clientY - window.innerHeight / 2) * factor);
    };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, [mx, my, factor]);

  return { x: sx, y: sy };
}

// ─────────────────────────────────────────────────────────────────────────────
// VISUAL PANEL — right-side abstract studio visual
// ─────────────────────────────────────────────────────────────────────────────
function VisualPanel() {
  const { x, y } = useMouseParallax(0.014);

  return (
    <motion.div style={{ x, y }} className="relative w-full h-full min-h-[520px]">

      {/* Main frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
        className="relative rounded-[28px] overflow-hidden"
        style={{
          border: `1px solid ${T.borderGold}`,
          background: T.bgCard,
          boxShadow: `0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(201,165,90,0.10)`,
          aspectRatio: "3/4",
          maxHeight: "580px",
        }}
      >
        {/* Abstract interior — replace with <img> or <Image> when portrait ready */}
        <div className="absolute inset-0" style={{ background: `linear-gradient(145deg, #1a1714 0%, #0C0B09 60%, #151210 100%)` }} />

        {/* Geometric composition */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Large circle — brand mark placeholder */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute w-64 h-64 rounded-full"
            style={{
              border: `1px solid rgba(201,165,90,0.15)`,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-40 h-40 rounded-full"
            style={{
              border: `1px dashed rgba(201,165,90,0.12)`,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />

          {/* Monogram center */}
          <div
            className="relative flex items-center justify-center w-24 h-24 rounded-full"
            style={{
              background: "rgba(201,165,90,0.06)",
              border: `1px solid rgba(201,165,90,0.3)`,
            }}
          >
            <span
              className="font-black text-3xl tracking-[0.08em]"
              style={{
                fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif",
                color: T.gold,
              }}
            >
              VM
            </span>
          </div>
        </div>

        {/* Corner detail lines */}
        {[
          "top-4 left-4 border-t border-l",
          "top-4 right-4 border-t border-r",
          "bottom-4 left-4 border-b border-l",
          "bottom-4 right-4 border-b border-r",
        ].map((pos, i) => (
          <div
            key={i}
            className={`absolute w-8 h-8 ${pos}`}
            style={{ borderColor: `rgba(201,165,90,0.35)` }}
          />
        ))}

        {/* Bottom info strip */}
        <div
          className="absolute bottom-0 left-0 right-0 px-6 py-5"
          style={{
            background: "linear-gradient(to top, rgba(12,11,9,0.95), transparent)",
          }}
        >
          <p
            className="text-[10px] uppercase tracking-[0.35em] mb-2"
            style={{ color: T.gold }}
          >
            Vava Media Studio
          </p>
          <p className="text-sm font-medium" style={{ color: T.creamDim }}>
            Creative Direction by Vanessa
          </p>
        </div>
      </motion.div>

      {/* Floating stat chip — top-left */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
        className="absolute -left-6 top-10 z-20 px-4 py-3 rounded-2xl"
        style={{
          background: "rgba(12,11,9,0.88)",
          border: `1px solid ${T.borderGold}`,
          backdropFilter: "blur(16px)",
          boxShadow: "0 8px 28px rgba(0,0,0,0.40)",
        }}
      >
        <p className="text-[9px] uppercase tracking-[0.28em] mb-1.5" style={{ color: T.gold }}>
          Creative Studio
        </p>
        <p className="text-xs font-semibold" style={{ color: T.cream }}>
          Full-Service Design
        </p>
      </motion.div>

      {/* Floating available chip — bottom-right */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease: EASE }}
        className="absolute -right-4 bottom-20 z-20 flex items-center gap-2.5 px-4 py-3 rounded-2xl"
        style={{
          background: "rgba(12,11,9,0.88)",
          border: `1px solid rgba(201,165,90,0.22)`,
          backdropFilter: "blur(16px)",
          boxShadow: "0 8px 28px rgba(0,0,0,0.40)",
        }}
      >
        <motion.span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ background: "#5CB87A" }}
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <span className="text-[11px] font-semibold" style={{ color: T.cream }}>
          Taking Projects
        </span>
      </motion.div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE ROW — ledger-style manifest entry
// ─────────────────────────────────────────────────────────────────────────────
function ServiceRow({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.7 + index * 0.1, duration: 0.55, ease: EASE }}
      className="group flex items-start gap-4 py-3.5 cursor-default"
      style={{ borderBottom: `1px solid ${T.border}` }}
    >
      {/* Index number */}
      <span
        className="text-[10px] font-bold tracking-[0.2em] mt-0.5 flex-shrink-0 w-6"
        style={{ color: T.gold, fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif", fontSize: "13px" }}
      >
        {service.index}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-4">
          <span
            className="text-sm font-semibold tracking-[0.02em] transition-colors duration-300 group-hover:text-[#E0BE82]"
            style={{ color: T.cream, fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif", fontSize: "15px", letterSpacing: "0.06em" }}
          >
            {service.name}
          </span>
          {/* Arrow — reveals on hover */}
          <span
            className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
            style={{ color: T.gold }}
          >
            ↗
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] uppercase tracking-[0.18em] font-medium"
              style={{ color: T.creamMuted }}
            >
              {tag}
              {tag !== service.tags[service.tags.length - 1] && (
                <span className="mx-1.5" style={{ color: T.gold, opacity: 0.4 }}>·</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCROLL INDICATOR — pill with animated dot
// ─────────────────────────────────────────────────────────────────────────────
function ScrollIndicator() {
  return (
    <motion.a
      href="#portfolio"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.7 }}
      className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      style={{ color: T.creamMuted }}
    >
      <span
        className="text-[9px] uppercase tracking-[0.4em] font-medium"
        style={{ fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif", letterSpacing: "0.35em", color: T.creamMuted }}
      >
        Scroll
      </span>
      {/* Pill */}
      <span
        className="flex h-14 w-8 items-start justify-center rounded-full p-2"
        style={{ border: `1px solid rgba(245,237,216,0.12)`, background: "rgba(255,245,220,0.02)" }}
      >
        <motion.span
          animate={{ y: [0, 14, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: T.gold }}
        />
      </span>
    </motion.a>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────────────────────────────────────────
export default function HeroSection() {

  // Orchestrated stagger timing
  const t = {
    label:    0.15,
    byline:   0.28,
    h1a:      0.38,
    h1b:      0.50,
    h1c:      0.60,
    desc:     0.72,
    services: 0.66,
    cta:      0.84,
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: T.bg }}
    >
      <Grain />
      <GeometricGrid />

      {/* ── LAYOUT ── */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-28 lg:min-h-screen lg:flex lg:items-center">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 xl:gap-24 w-full items-center">

          {/* ════════════════════════════════
              LEFT COLUMN — EDITORIAL CONTENT
          ════════════════════════════════ */}
          <div className="flex flex-col">

            {/* Studio label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: t.label, ease: EASE }}
              className="inline-flex items-center gap-3 mb-6"
            >
              {/* Gold rule */}
              <span className="h-px w-10" style={{ background: T.gold }} />
              <span
                className="text-[11px] uppercase tracking-[0.38em] font-semibold"
                style={{
                  color: T.gold,
                  fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif",
                  letterSpacing: "0.32em",
                  fontSize: "12px",
                }}
              >
                Vava Media
              </span>
            </motion.div>

            {/* Byline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: t.byline, ease: EASE }}
              className="mb-5 text-sm uppercase tracking-[0.28em]"
              style={{ color: T.creamMuted, fontFamily: "system-ui" }}
            >
              Vanessa — Creative Director & Founder
            </motion.p>

            {/* ── HEADLINE — 3 lines, large compressed display type ── */}
            <div className="mb-8 overflow-hidden">
              {/* Line 1 */}
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: t.h1a, ease: EASE }}
                  className="block font-black uppercase leading-[0.88]"
                  style={{
                    fontFamily: "'Bebas Neue', 'Barlow Condensed', 'Impact', sans-serif",
                    fontSize: "clamp(3.8rem, 9.5vw, 8.5rem)",
                    letterSpacing: "0.04em",
                    color: T.cream,
                  }}
                >
                  Crafting
                </motion.h1>
              </div>

              {/* Line 2 — gradient gold accent */}
              <div className="overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: t.h1b, ease: EASE }}
                  className="block font-black uppercase leading-[0.88]"
                  style={{
                    fontFamily: "'Bebas Neue', 'Barlow Condensed', 'Impact', sans-serif",
                    fontSize: "clamp(3.8rem, 9.5vw, 8.5rem)",
                    letterSpacing: "0.04em",
                    background: `linear-gradient(90deg, ${T.goldBright} 0%, ${T.gold} 60%, rgba(201,165,90,0.65) 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Visual Power.
                </motion.span>
              </div>

              {/* Line 3 — ghost outline */}
              <div className="overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: t.h1c, ease: EASE }}
                  className="block font-black uppercase leading-[0.88]"
                  style={{
                    fontFamily: "'Bebas Neue', 'Barlow Condensed', 'Impact', sans-serif",
                    fontSize: "clamp(3.8rem, 9.5vw, 8.5rem)",
                    letterSpacing: "0.04em",
                    WebkitTextStroke: `1.5px rgba(245,237,216,0.22)`,
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                  }}
                >
                  Brand Legacy.
                </motion.span>
              </div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: t.desc, ease: EASE }}
              className="mb-9 text-base leading-[1.85] max-w-[440px]"
              style={{ color: T.creamDim, fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              Premium identity systems, polished marketing visuals, and creative direction built to look{" "}
              <span style={{ color: T.cream, fontWeight: 600 }}>
                elegant, modern, and unmistakably high-end.
              </span>
            </motion.p>

            {/* ── SERVICES MANIFEST ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: t.services }}
              className="mb-9"
            >
              <div
                className="mb-3 pb-2 flex items-center justify-between"
                style={{ borderBottom: `1px solid rgba(201,165,90,0.25)` }}
              >
                <span
                  className="text-[10px] uppercase tracking-[0.32em] font-semibold"
                  style={{ color: T.gold }}
                >
                  Our Disciplines
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: T.creamMuted }}
                >
                  Full-Service Studio
                </span>
              </div>

              {SERVICES.map((service, i) => (
                <ServiceRow key={service.index} service={service} index={i} />
              ))}
            </motion.div>

            {/* ── CTA BUTTONS ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: t.cta, ease: EASE }}
              className="flex flex-wrap gap-4 items-center"
            >
              {/* Primary — gold fill */}
              <a href="#portfolio">
                <motion.span
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-[0.12em] cursor-pointer"
                  style={{
                    fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif",
                    fontSize: "15px",
                    letterSpacing: "0.18em",
                    background: T.gold,
                    color: T.bg,
                    boxShadow: `0 4px 24px rgba(201,165,90,0.32)`,
                  }}
                  whileHover={{
                    scale: 1.04,
                    boxShadow: `0 8px 36px rgba(201,165,90,0.48)`,
                    background: T.goldBright,
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                >
                  View Our Work
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 13L13 3M13 3H5M13 3V11" stroke={T.bg} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.span>
              </a>

              {/* Secondary — ghost */}
              <a href="#contact">
                <motion.span
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-[0.18em] cursor-pointer"
                  style={{
                    fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif",
                    fontSize: "15px",
                    border: `1.5px solid rgba(245,237,216,0.16)`,
                    background: "rgba(255,245,220,0.03)",
                    color: T.creamDim,
                    backdropFilter: "blur(8px)",
                  }}
                  whileHover={{
                    scale: 1.04,
                    borderColor: T.borderGold,
                    color: T.cream,
                    background: "rgba(201,165,90,0.06)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                >
                  Contact Vava Media
                </motion.span>
              </a>
            </motion.div>

          </div>

          {/* ════════════════════════════════
              RIGHT COLUMN — VISUAL
          ════════════════════════════════ */}
          <div className="hidden lg:block">
            <VisualPanel />
          </div>

        </div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <ScrollIndicator />

      {/* ── BOTTOM MARQUEE ── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden"
        style={{ borderTop: `1px solid ${T.border}` }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap py-3"
        >
          {[
            "Brand Identity",
            "Graphic Design",
            "Photography",
            "Merchandise Branding",
            "Visual Production",
            "Print Design",
            "Art Direction",
            "Creative Strategy",
            "Brand Identity",
            "Graphic Design",
            "Photography",
            "Merchandise Branding",
            "Visual Production",
            "Print Design",
            "Art Direction",
            "Creative Strategy",
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-5 mx-6">
              <span
                className="text-[10px] uppercase tracking-[0.3em] font-medium"
                style={{ color: T.creamMuted }}
              >
                {item}
              </span>
              <span style={{ color: T.gold, opacity: 0.35, fontSize: "8px" }}>◆</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Google Fonts — move to <head> / layout in production */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700;800;900&display=swap');
      `}</style>
    </section>
  );
}