import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Phone, CheckCircle2, Sparkles } from "lucide-react";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

type LightTheme = {
  id: string;
  name: string;
  glowClass: string;
  badge: string;
  accentHex: string;
};

const LIGHT_THEMES: LightTheme[] = [
  {
    id: "warm-white",
    name: "Architectural Warm White (2700K)",
    glowClass: "shadow-[0_0_50px_rgba(251,191,36,0.4)]",
    badge: "Everyday Luxury",
    accentHex: "#fef08a",
  },
  {
    id: "christmas",
    name: "Christmas Holiday Red & Green",
    glowClass: "shadow-[0_0_50px_rgba(239,68,68,0.4)]",
    badge: "Holiday Festival",
    accentHex: "#ef4444",
  },
  {
    id: "patriotic",
    name: "4th of July Patriotic",
    glowClass: "shadow-[0_0_50px_rgba(37,99,235,0.4)]",
    badge: "Red, White & Blue",
    accentHex: "#3b82f6",
  },
  {
    id: "gameday",
    name: "Atlanta Game Day (Falcons/Bulldogs)",
    glowClass: "shadow-[0_0_50px_rgba(220,38,38,0.4)]",
    badge: "Game Day Spirit",
    accentHex: "#dc2626",
  },
];

export default function AtlantaHeroSection() {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;
  const [activeTheme, setActiveTheme] = useState<LightTheme>(LIGHT_THEMES[0]);

  return (
    <section id="hero" className="relative min-h-[95svh] overflow-hidden pt-28 pb-16 text-foreground isolate">
      {/* Background Soft Studio Glow & Dusk Luxury Residence */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury home with permanent roofline lighting at dusk"
          className="h-full w-full object-cover object-center opacity-25"
        />
        <div
          className="absolute inset-0 transition-all duration-700 pointer-events-none mix-blend-screen opacity-50"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 30%, ${activeTheme.accentHex}25 0%, transparent 70%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090a0d]/90 via-[#090a0d]/70 to-[#090a0d]" />
      </div>

      {/* Ghost Background Script Accent */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*1.9)] leading-none text-accent/10 font-script select-none"
      >
        atlanta
      </p>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        
        {/* Top Logo Badge */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-center"
        >
          <img
            src={LOGO_URL}
            alt="Atlanta Permanent Lights"
            className="h-16 w-auto object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          />
          <span className="hidden sm:inline-block h-8 w-px bg-border/60" />
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--primary-cta)] font-mono">North Atlanta Premier</span>
            <span className="text-xs text-muted-foreground font-sans">Commercial Architectural Roofline Systems</span>
          </div>
        </motion.div>

        {/* Script Accent Subhead */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.1 }}
          className="text-center mb-2"
        >
          <p className="font-script text-[length:var(--text-script)] text-[var(--primary-cta)] leading-snug">
            Premium Permanent Lighting. Designed for Every Occasion.
          </p>
        </motion.div>

        {/* Main Serif Headline */}
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.2 }}
          className="font-heading text-[length:var(--text-h1)] font-normal tracking-tight text-center uppercase text-balance leading-[0.95] max-w-4xl mx-auto mb-6"
        >
          NEVER HANG LIGHTS AGAIN.
        </motion.h1>

        {/* Description Body */}
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.3 }}
          className="text-center text-muted-foreground text-[length:var(--text-body-lg)] max-w-2xl mx-auto leading-relaxed mb-10 text-balance font-light"
        >
          Custom-engineered low-profile track systems that seamlessly match your soffit by day and bring your roofline to life with warm architectural glow or millions of customizable colors by night.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a href="/contact" className="btn-primary">
            <span className="btn-label">Request a Free Estimate</span>
          </a>

          <a href="/gallery" className="btn-secondary">
            <span className="btn-label">Explore Our Work</span>
          </a>
        </motion.div>

        {/* Center Capsule Framing: Live Roofline Simulator Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.4 }}
          className="max-w-3xl mx-auto rounded-3xl border border-border bg-card/85 p-6 backdrop-blur-xl shadow-2xl overflow-hidden relative"
        >
          <div
            className="absolute top-0 left-0 right-0 h-1 transition-colors duration-500"
            style={{ backgroundColor: activeTheme.accentHex }}
          />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--primary-cta)]">
              <Sparkles className="size-4" />
              <span>Interactive Roofline Simulator</span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-border bg-background text-muted-foreground font-mono">
              {activeTheme.badge}
            </span>
          </div>

          {/* House Graphic in Capsule Frame */}
          <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-border/80 bg-black mb-5">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury residence illuminated by permanent architectural lighting"
              className="h-full w-full object-cover opacity-60"
            />

            {/* Simulated Roofline LEDs */}
            <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-around px-6">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className={`size-3 rounded-full transition-all duration-500 ${activeTheme.glowClass}`}
                  style={{
                    backgroundColor: activeTheme.accentHex,
                    boxShadow: `0 0 16px ${activeTheme.accentHex}, 0 0 32px ${activeTheme.accentHex}`,
                  }}
                />
              ))}
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md text-xs border border-white/10">
              <span className="font-heading text-sm text-foreground">{activeTheme.name}</span>
              <span className="text-[11px] text-[var(--primary-cta)] font-mono">App Controlled</span>
            </div>
          </div>

          {/* Theme Selector Buttons */}
          <p className="text-xs text-muted-foreground mb-3 font-mono uppercase tracking-wider">Select a lighting theme to preview:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LIGHT_THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setActiveTheme(theme)}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-sans text-left transition-all border ${
                  activeTheme.id === theme.id
                    ? "border-[var(--primary-cta)] bg-[var(--primary-cta)]/15 text-foreground shadow-md"
                    : "border-border/60 bg-background/50 text-muted-foreground hover:bg-background hover:text-foreground"
                }`}
              >
                <span
                  className="size-3.5 rounded-full shrink-0 shadow-sm"
                  style={{ backgroundColor: theme.accentHex }}
                />
                <span className="truncate font-medium">{theme.name}</span>
              </button>
            ))}
          </div>

          {/* Trust Highlights */}
          <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground font-sans">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-[var(--primary-cta)] shrink-0" />
              <span>Commercial IP68 Track</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[var(--primary-cta)] shrink-0" />
              <span>50,000 Hour Lifetime</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-[var(--primary-cta)] shrink-0" />
              <a href="tel:4044458837" className="font-semibold text-foreground hover:text-[var(--primary-cta)]">
                (404) 445-8837
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
