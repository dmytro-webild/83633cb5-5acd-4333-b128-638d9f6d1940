import { motion, useReducedMotion } from "motion/react";
import { EyeOff, Palette, Sun, Calendar, Smartphone, Sliders, ShieldCheck, Wrench } from "lucide-react";

export interface SystemFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  tag: string;
}

const SYSTEM_FEATURES: SystemFeature[] = [
  {
    icon: EyeOff,
    title: "Nearly Invisible Track Installation",
    description: "Our custom-extruded aluminum channels are color-matched precisely to your home's soffit and trim. During the day, the system remains virtually unseen.",
    tag: "Daytime Discretion",
  },
  {
    icon: Palette,
    title: "Millions of Customizable Colors",
    description: "Access over 16 million RGBW color combinations with true white LEDs. Create custom palettes for holidays, events, or architectural highlights.",
    tag: "16M+ Colors",
  },
  {
    icon: Sun,
    title: "Warm White Everyday Lighting",
    description: "Enjoy elegant, warm 2700K-3000K architectural lighting every single evening to enhance your home's security, curb appeal, and beauty.",
    tag: "Architectural Glow",
  },
  {
    icon: Calendar,
    title: "Holiday, Seasonal & Game Day Presets",
    description: "Switch from Christmas red and green to 4th of July red, white, and blue, or Atlanta Falcons and Georgia Bulldogs game day colors in one tap.",
    tag: "One-Tap Presets",
  },
  {
    icon: Smartphone,
    title: "Smartphone App Control",
    description: "Intuitive mobile application for iOS and Android lets you control individual lights, adjust brightness, set timers, and build custom light patterns from anywhere.",
    tag: "iOS & Android",
  },
  {
    icon: Sliders,
    title: "Scheduling, Dimming & Dynamic Effects",
    description: "Automate your lighting with built-in sunrise/sunset schedules, smooth dimming, chasers, waves, and gentle breathing color transitions.",
    tag: "Full Automation",
  },
  {
    icon: Wrench,
    title: "Professional Installation & Support",
    description: "Our certified Atlanta installation team custom-fits every track to your roofline, handles all wiring safely, and provides dedicated local customer service.",
    tag: "Turnkey Service",
  },
  {
    icon: ShieldCheck,
    title: "All-Weather Commercial Durability",
    description: "IP68 waterproof rated, UV-stabilized, and impact-resistant bulbs designed to endure heavy rain, ice, heat, and humidity for over 50,000 hours.",
    tag: "IP68 Rated",
  },
];

export default function LightingSystemSection() {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;

  return (
    <section id="system" className="relative py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="font-mono text-xs uppercase font-bold tracking-[0.22em] text-[var(--primary-cta)] mb-2"
          >
            Engineering & Technology
          </motion.p>
          
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="font-heading text-[length:var(--text-h2)] font-normal uppercase tracking-tight text-balance mb-4"
          >
            OUR LIGHTING SYSTEM
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.2 }}
            className="text-muted-foreground text-[length:var(--text-body-lg)] text-balance leading-relaxed font-light"
          >
            Engineered specifically for upscale homes in North Atlanta. We specialize exclusively in permanent architectural lighting—NOT temporary holiday strands or cheap DIY strips.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)]">
          {SYSTEM_FEATURES.map((feat, index) => {
            const IconComp = feat.icon;
            return (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease, delay: index * 0.06 }}
                className="group relative rounded-[var(--radius-card)] border border-border bg-card p-6 transition-all duration-500 hover:border-[var(--primary-cta)]/60 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="size-11 rounded-full border border-[color-mix(in_srgb,var(--primary-cta)_30%,transparent)] bg-[color-mix(in_srgb,var(--primary-cta)_12%,transparent)] flex items-center justify-center text-[var(--primary-cta)] transition-transform duration-300 group-hover:scale-110">
                      <IconComp className="size-5" />
                    </div>
                    <span className="kit-label text-muted-foreground text-[10px] px-2.5 py-1 rounded-full border border-border bg-background">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-normal text-foreground mb-2 leading-tight group-hover:text-[var(--primary-cta)] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-light">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] font-sans font-medium text-[var(--primary-cta)]">
                  <span>Learn System Detail</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Invisible Track Detail Banner */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="mt-16 rounded-3xl border border-border bg-card p-8 md:p-12 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="kit-label text-[var(--primary-cta)]">
                The Invisible Track Technology
              </span>
              <h3 className="font-heading text-[length:var(--text-h2)] font-normal text-foreground leading-tight">
                Discreet by Day. Magnificent by Night.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-light text-balance">
                Our ultra-low profile aluminum track encases every LED bulb and wire snugly under your soffit fascia. Custom powder-coated to match your house trim exact color (White, Bronze, Black, Ivory, Charcoal, Sandstone).
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-full bg-background border border-border text-foreground">Color-Matched Aluminum</span>
                <span className="px-3 py-1.5 rounded-full bg-background border border-border text-foreground">Hidden Wire Channels</span>
                <span className="px-3 py-1.5 rounded-full bg-background border border-border text-foreground">Zero Exposed Cables</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl border border-border overflow-hidden shadow-2xl w-full">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797604260610-pezol3i3.jpg"
                  alt="detail shot of modern business buildings"
                  className="h-64 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                  <p className="text-xs text-foreground font-light">
                    Clean, flush installation along architectural soffit overhangs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
