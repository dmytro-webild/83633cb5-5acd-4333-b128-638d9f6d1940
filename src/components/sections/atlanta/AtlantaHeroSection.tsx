import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Phone, CheckCircle2, Sparkles, Palette, Check } from "lucide-react";
import { TransparentLogo } from "@/components/ui/TransparentLogo";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

type LightTheme = {
  id: string;
  name: string;
  glowClass: string;
  badge: string;
  accentHex: string;
  colors: string[];
};

const LIGHT_THEMES: LightTheme[] = [
  {
    id: "logo-signature",
    name: "Atlanta Signature Teal & Coral",
    glowClass: "shadow-[0_0_50px_rgba(35,139,149,0.6)]",
    badge: "Logo Signature",
    accentHex: "#238b95",
    colors: ["#238b95", "#d94a38", "#f5b638"],
  },
  {
    id: "warm-white",
    name: "Architectural Warm White (2700K)",
    glowClass: "shadow-[0_0_50px_rgba(254,240,138,0.5)]",
    badge: "Everyday Luxury",
    accentHex: "#fef08a",
    colors: ["#fef08a"],
  },
  {
    id: "christmas",
    name: "Christmas Holiday Red & Green",
    glowClass: "shadow-[0_0_50px_rgba(239,68,68,0.5)]",
    badge: "Holiday Festival",
    accentHex: "#ef4444",
    colors: ["#ef4444", "#10b981"],
  },
  {
    id: "patriotic",
    name: "4th of July Patriotic",
    glowClass: "shadow-[0_0_50px_rgba(59,130,246,0.5)]",
    badge: "Red, White & Blue",
    accentHex: "#3b82f6",
    colors: ["#ef4444", "#ffffff", "#3b82f6"],
  },
  {
    id: "sunset",
    name: "Golden Sunset & Sunset Coral",
    glowClass: "shadow-[0_0_50px_rgba(217,74,56,0.5)]",
    badge: "Warm Sunset",
    accentHex: "#d94a38",
    colors: ["#d94a38", "#f5b638"],
  },
  {
    id: "cyber",
    name: "Neon Violet & Cyan Chaser",
    glowClass: "shadow-[0_0_50px_rgba(168,85,247,0.5)]",
    badge: "Modern Party",
    accentHex: "#a855f7",
    colors: ["#a855f7", "#238b95"],
  },
];

const COLOR_SWATCHES = [
  { name: "Logo Teal", hex: "#238b95" },
  { name: "Sunset Crimson", hex: "#d94a38" },
  { name: "Warm Gold", hex: "#f5b638" },
  { name: "Ruby Red", hex: "#ef4444" },
  { name: "Emerald Green", hex: "#10b981" },
  { name: "Electric Blue", hex: "#3b82f6" },
  { name: "Royal Purple", hex: "#8b5cf6" },
  { name: "Crisp White", hex: "#ffffff" },
];

export default function AtlantaHeroSection() {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;
  const [activeTheme, setActiveTheme] = useState<LightTheme>(LIGHT_THEMES[0]);
  const [selectedColorHex, setSelectedColorHex] = useState<string | null>(null);

  // Active color list for roofline LEDs
  const currentColors = useMemo(() => {
    if (selectedColorHex) return [selectedColorHex];
    return activeTheme.colors;
  }, [selectedColorHex, activeTheme]);

  const activeAccent = selectedColorHex || activeTheme.accentHex;

  const handleSelectSwatch = (hex: string) => {
    setSelectedColorHex(hex);
  };

  const handleSelectTheme = (theme: LightTheme) => {
    setSelectedColorHex(null);
    setActiveTheme(theme);
  };

  // Generate roofline LED coordinates for house exterior
  const rooflineLEDs = useMemo(() => {
    const leds: { x: number; y: number; section: string }[] = [];
    
    // Helper to add points along a segment
    const addSegment = (x1: number, y1: number, x2: number, y2: number, count: number, section: string) => {
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1 || 1);
        leds.push({
          x: x1 + (x2 - x1) * t,
          y: y1 + (y2 - y1) * t,
          section,
        });
      }
    };

    // Left Dormer Peak (80, 160) -> (160, 100) -> (240, 150)
    addSegment(80, 160, 160, 100, 6, "left-dormer-left");
    addSegment(160, 100, 240, 150, 6, "left-dormer-right");

    // Main Roof Center Peak (240, 150) -> (400, 45) -> (560, 150)
    addSegment(240, 150, 400, 45, 10, "main-left");
    addSegment(400, 45, 560, 150, 10, "main-right");

    // Right Wing Gable Peak (560, 150) -> (650, 110) -> (740, 185)
    addSegment(560, 150, 650, 110, 6, "right-wing-left");
    addSegment(650, 110, 740, 185, 6, "right-wing-right");

    // Lower Eave / Porch Roofline (120, 220) -> (680, 220)
    addSegment(120, 220, 680, 220, 14, "porch-eave");

    return leds;
  }, []);

  return (
    <section id="hero" className="relative min-h-[95svh] overflow-hidden pt-28 pb-16 text-foreground isolate">
      {/* Background Soft Studio Glow & Dusk Luxury Residence */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="https://img.b2bpic.net/free-photo/minimalist-architecture-space_23-2151912512.jpg"
          alt="Minimalist architecture space"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div
          className="absolute inset-0 transition-all duration-700 pointer-events-none mix-blend-screen opacity-50"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 30%, ${activeAccent}25 0%, transparent 70%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/80 via-[var(--background)]/60 to-[var(--background)]" />
      </div>

      {/* Ghost Background Headline Watermark */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*1.4)] leading-none text-foreground/5 font-heading font-extrabold uppercase tracking-widest select-none"
      >
        ATLANTA
      </p>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        
        {/* Top Prominent Logo Showcase */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 15, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease }}
          className="flex flex-col items-center justify-center mb-8 text-center"
        >
          <div className="relative group p-4 sm:p-6 md:p-8 rounded-3xl bg-card/30 backdrop-blur-sm border border-[var(--primary-cta)]/20 shadow-2xl mb-4">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-[var(--primary-cta)]/10 via-transparent to-[var(--secondary-cta)]/5 pointer-events-none" />
            <TransparentLogo
              src={LOGO_URL}
              alt="Atlanta Permanent Lights"
              className="h-36 sm:h-48 md:h-60 lg:h-72 w-auto max-w-[90vw] object-contain drop-shadow-[0_12px_40px_rgba(35,139,149,0.35)] transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-sm uppercase font-bold tracking-[0.25em] text-[var(--primary-cta)] font-mono">
              Atlanta Permanent Lights
            </span>
          </div>
        </motion.div>

        {/* Accent Subhead */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.1 }}
          className="text-center mb-3"
        >
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[var(--primary-cta)] leading-snug">
            Premium Permanent Lighting • Designed for Every Occasion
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
          <a href="https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" className="btn-primary">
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
            style={{ backgroundColor: activeAccent }}
          />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--primary-cta)]">
              <Sparkles className="size-4" />
              <span>Interactive Roofline Lighting Simulator</span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-border bg-background text-muted-foreground font-mono">
              {selectedColorHex ? "Custom Color Selected" : activeTheme.badge}
            </span>
          </div>

          {/* House Graphic & Roofline LED Overlay Canvas */}
          <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-border/80 bg-slate-950 mb-5 group">
            {/* Real Residence Exterior Photo Background */}
            <img
              src="https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797604539947-cgyvtywi.jpg"
              alt="Luxury modern home exterior with permanent roofline lighting"
              className="h-full w-full object-cover brightness-[0.45] contrast-[1.1] transition-all duration-700"
            />

            {/* Nighttime Soffit Ambient Wash Gradient */}
            <div
              className="absolute inset-0 pointer-events-none transition-all duration-700 opacity-70 mix-blend-screen"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${activeAccent}40 0%, transparent 65%)`,
              }}
            />

            {/* SVG Interactive House Roofline & LED Strand */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 800 320"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                {/* Soffit Wash Gradients */}
                <linearGradient id="soffitGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={activeAccent} stopOpacity="0.6" />
                  <stop offset="100%" stopColor={activeAccent} stopOpacity="0" />
                </linearGradient>

                <filter id="ledGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="blur1" />
                  <feGaussianBlur stdDeviation="6" result="blur2" />
                  <feMerge>
                    <feMergeNode in="blur2" />
                    <feMergeNode in="blur1" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soffit Illumination Polygon Washes under Rooflines */}
              <polygon points="160,100 80,160 240,150" fill="url(#soffitGlow)" opacity="0.4" />
              <polygon points="400,45 240,150 560,150" fill="url(#soffitGlow)" opacity="0.5" />
              <polygon points="650,110 560,150 740,185" fill="url(#soffitGlow)" opacity="0.4" />
              <polygon points="120,220 680,220 680,260 120,260" fill="url(#soffitGlow)" opacity="0.3" />

              {/* Low-Profile Aluminum Track Path (Off-state soffit track line) */}
              <path
                d="M 80 160 L 160 100 L 240 150 L 400 45 L 560 150 L 650 110 L 740 185 M 120 220 L 680 220"
                fill="none"
                stroke="#1e293b"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Active Glowing Roofline Light Track */}
              <path
                d="M 80 160 L 160 100 L 240 150 L 400 45 L 560 150 L 650 110 L 740 185 M 120 220 L 680 220"
                fill="none"
                stroke={activeAccent}
                strokeWidth="2"
                strokeOpacity="0.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0 0 6px ${activeAccent})` }}
              />

              {/* Roofline LED Bulbs traced dynamically on the House */}
              {rooflineLEDs.map((led, idx) => {
                const bulbColor = currentColors[idx % currentColors.length];
                return (
                  <g key={idx}>
                    {/* Outer Glow Halo */}
                    <circle
                      cx={led.x}
                      cy={led.y}
                      r="7"
                      fill={bulbColor}
                      opacity="0.4"
                      filter="url(#ledGlow)"
                    />
                    {/* Crisp LED Bulb Node */}
                    <circle
                      cx={led.x}
                      cy={led.y}
                      r="3.5"
                      fill={bulbColor}
                      stroke="#ffffff"
                      strokeWidth="0.75"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Bottom Status Overlay */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-4 py-2.5 rounded-xl bg-card/90 backdrop-blur-md text-xs border border-border text-foreground shadow-md">
              <div className="flex items-center gap-2">
                <span
                  className="size-3 rounded-full animate-pulse"
                  style={{ backgroundColor: activeAccent, boxShadow: `0 0 10px ${activeAccent}` }}
                />
                <span className="font-heading text-sm text-foreground">
                  {selectedColorHex ? `Custom Color (${selectedColorHex})` : activeTheme.name}
                </span>
              </div>
              <span className="text-[11px] text-[var(--primary-cta)] font-mono">Roofline Track Active</span>
            </div>
          </div>

          {/* Interactive Color Selection - Click any color to illuminate roofline */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider flex items-center gap-1.5">
                <Palette className="size-3.5 text-[var(--primary-cta)]" />
                <span>Click a color to change the roofline lighting:</span>
              </p>
              {selectedColorHex && (
                <button
                  onClick={() => setSelectedColorHex(null)}
                  className="text-[11px] text-[var(--primary-cta)] hover:underline font-mono"
                >
                  Reset to theme
                </button>
              )}
            </div>

            {/* Quick Color Swatches */}
            <div className="flex flex-wrap items-center gap-2">
              {COLOR_SWATCHES.map((swatch) => {
                const isSelected = selectedColorHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    onClick={() => handleSelectSwatch(swatch.hex)}
                    title={swatch.name}
                    className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-sans transition-all border ${
                      isSelected
                        ? "border-[var(--primary-cta)] bg-[var(--primary-cta)]/20 text-foreground ring-2 ring-[var(--primary-cta)]/50"
                        : "border-border/70 bg-background/60 text-muted-foreground hover:bg-background hover:text-foreground hover:border-border"
                    }`}
                  >
                    <span
                      className="size-4 rounded-full border border-black/30 shrink-0 shadow-sm transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: swatch.hex,
                        boxShadow: `0 0 8px ${swatch.hex}80`,
                      }}
                    />
                    <span className="font-medium text-[11px]">{swatch.name}</span>
                    {isSelected && <Check className="size-3 text-[var(--primary-cta)]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme Preset Selector Buttons */}
          <p className="text-xs text-muted-foreground mb-3 font-mono uppercase tracking-wider">Or choose a multi-color theme preset:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LIGHT_THEMES.map((theme) => {
              const isSelected = !selectedColorHex && activeTheme.id === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => handleSelectTheme(theme)}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-sans text-left transition-all border ${
                    isSelected
                      ? "border-[var(--primary-cta)] bg-[var(--primary-cta)]/15 text-foreground shadow-md ring-1 ring-[var(--primary-cta)]/40"
                      : "border-border/60 bg-background/50 text-muted-foreground hover:bg-background hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-1 shrink-0">
                    {theme.colors.map((c, i) => (
                      <span
                        key={i}
                        className="size-3 rounded-full shadow-sm"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <span className="truncate font-medium">{theme.name}</span>
                </button>
              );
            })}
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
