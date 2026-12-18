import { motion, useReducedMotion } from "motion/react";
import { Award, ShieldCheck, Sparkles, HeartHandshake, Check, X } from "lucide-react";

export default function WhyChooseUsSection() {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;

  return (
    <section id="why-us" className="relative py-[var(--section-space)] text-foreground border-t border-b border-border/70 overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="font-mono text-xs uppercase font-bold tracking-[0.22em] text-[var(--primary-cta)] mb-2"
          >
            Excellence & Distinction
          </motion.p>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="font-heading text-[length:var(--text-h2)] font-normal uppercase tracking-tight text-balance mb-4"
          >
            WHY CHOOSE US
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.2 }}
            className="text-muted-foreground text-[length:var(--text-body-lg)] text-balance leading-relaxed font-light"
          >
            We deliver high-end architectural lighting systems that elevate luxury residences. Here is how we compare to outdated temporary lights and cheap DIY products.
          </motion.p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)] mb-20">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="rounded-[var(--radius-card)] border border-border bg-card p-6 flex flex-col justify-between hover:border-[var(--primary-cta)]/50 transition-colors"
          >
            <div>
              <div className="size-11 rounded-full bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] border border-[color-mix(in_srgb,var(--primary-cta)_30%,transparent)] text-[var(--primary-cta)] flex items-center justify-center mb-5">
                <Award className="size-5" />
              </div>
              <h3 className="font-heading text-lg font-normal mb-2">Premium Products</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-light">
                Commercial-grade aluminum tracks and optical-grade LED lenses engineered for 50,000+ hours of flawless operation.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.08 }}
            className="rounded-[var(--radius-card)] border border-border bg-card p-6 flex flex-col justify-between hover:border-[var(--primary-cta)]/50 transition-colors"
          >
            <div>
              <div className="size-11 rounded-full bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] border border-[color-mix(in_srgb,var(--primary-cta)_30%,transparent)] text-[var(--primary-cta)] flex items-center justify-center mb-5">
                <ShieldCheck className="size-5" />
              </div>
              <h3 className="font-heading text-lg font-normal mb-2">Reliable Warranties</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-light">
                Comprehensive multi-year warranty covering all hardware, track color finish, LED bulbs, and electrical components.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.16 }}
            className="rounded-[var(--radius-card)] border border-border bg-card p-6 flex flex-col justify-between hover:border-[var(--primary-cta)]/50 transition-colors"
          >
            <div>
              <div className="size-11 rounded-full bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] border border-[color-mix(in_srgb,var(--primary-cta)_30%,transparent)] text-[var(--primary-cta)] flex items-center justify-center mb-5">
                <Sparkles className="size-5" />
              </div>
              <h3 className="font-heading text-lg font-normal mb-2">Custom Architectural Fit</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-light">
                Precision cut tracks match gables, dormers, and eaves seamlessly with zero exposed wiring or unsightly gaps.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.24 }}
            className="rounded-[var(--radius-card)] border border-border bg-card p-6 flex flex-col justify-between hover:border-[var(--primary-cta)]/50 transition-colors"
          >
            <div>
              <div className="size-11 rounded-full bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] border border-[color-mix(in_srgb,var(--primary-cta)_30%,transparent)] text-[var(--primary-cta)] flex items-center justify-center mb-5">
                <HeartHandshake className="size-5" />
              </div>
              <h3 className="font-heading text-lg font-normal mb-2">Local Atlanta Service</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-light">
                Based locally in North Atlanta. Direct line support and responsive service technicians for Cobb, Fulton, and Gwinnett counties.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Comparison Table Ledger */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="rounded-3xl border border-border bg-card p-6 sm:p-10 backdrop-blur-xl shadow-2xl"
        >
          <h3 className="font-heading text-[length:var(--text-h3)] font-normal text-center uppercase tracking-tight mb-8 text-foreground">
            Permanent Architectural Lighting vs. Alternatives
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border/80 text-muted-foreground font-mono">
                  <th className="py-4 px-4 font-normal uppercase tracking-wider w-1/3">Feature / Capability</th>
                  <th className="py-4 px-4 font-medium uppercase tracking-wider text-[var(--primary-cta)] bg-[color-mix(in_srgb,var(--primary-cta)_10%,transparent)] rounded-t-xl w-1/3 text-center">
                    Atlanta Permanent Lights
                  </th>
                  <th className="py-4 px-4 font-normal uppercase tracking-wider w-1/3 text-center">
                    Temporary / Seasonal Lights
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 font-sans">
                <tr>
                  <td className="py-4 px-4 font-medium text-foreground">Year-Round Architectural Warm White</td>
                  <td className="py-4 px-4 text-center font-medium text-[var(--primary-cta)] bg-[color-mix(in_srgb,var(--primary-cta)_5%,transparent)]">
                    <Check className="size-4 inline text-emerald-400 mr-1" /> Yes (2700K Warm White)
                  </td>
                  <td className="py-4 px-4 text-center text-muted-foreground">
                    <X className="size-4 inline text-rose-500 mr-1" /> No (Must remove after holidays)
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-medium text-foreground">Invisible Daytime Track</td>
                  <td className="py-4 px-4 text-center font-medium text-[var(--primary-cta)] bg-[color-mix(in_srgb,var(--primary-cta)_5%,transparent)]">
                    <Check className="size-4 inline text-emerald-400 mr-1" /> Custom soffit color match
                  </td>
                  <td className="py-4 px-4 text-center text-muted-foreground">
                    <X className="size-4 inline text-rose-500 mr-1" /> Ugly dangling wires & clips
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-medium text-foreground">Safety / Ladder Risk</td>
                  <td className="py-4 px-4 text-center font-medium text-[var(--primary-cta)] bg-[color-mix(in_srgb,var(--primary-cta)_5%,transparent)]">
                    <Check className="size-4 inline text-emerald-400 mr-1" /> Zero (Installed once forever)
                  </td>
                  <td className="py-4 px-4 text-center text-muted-foreground">
                    <X className="size-4 inline text-rose-500 mr-1" /> High risk every winter
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-medium text-foreground">Smartphone App & Scheduling</td>
                  <td className="py-4 px-4 text-center font-medium text-[var(--primary-cta)] bg-[color-mix(in_srgb,var(--primary-cta)_5%,transparent)]">
                    <Check className="size-4 inline text-emerald-400 mr-1" /> 16 Million colors + timers
                  </td>
                  <td className="py-4 px-4 text-center text-muted-foreground">
                    <X className="size-4 inline text-rose-500 mr-1" /> Basic manual plug timers
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-medium text-foreground">Weather Rating & Lifespan</td>
                  <td className="py-4 px-4 text-center font-medium text-[var(--primary-cta)] bg-[color-mix(in_srgb,var(--primary-cta)_5%,transparent)]">
                    <Check className="size-4 inline text-emerald-400 mr-1" /> IP68 (50,000+ hours)
                  </td>
                  <td className="py-4 px-4 text-center text-muted-foreground">
                    <X className="size-4 inline text-rose-500 mr-1" /> Replace strands every 1-2 yrs
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-10 text-center">
            <a href="https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" className="btn-primary">
              <span className="btn-label">Get Your Free Custom Quote</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
