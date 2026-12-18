import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Question = { title: string; description: string };

type FaqCrossAccordionProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

export default function FaqCrossAccordion({
  tag = "Frequently Asked Questions",
  title = "Everything You Need to Know",
  description = "Common questions about our commercial permanent roofline lighting systems in Atlanta.",
  items = [
    {
      title: "Are the lights visible on my house during the daytime?",
      description: "No! Our custom aluminum track system is engineered to fit snugly under your soffit and fascia. We custom color-match the aluminum channel to your exact trim color (White, Bronze, Black, Ivory, etc.) so it remains virtually invisible during the day."
    },
    {
      title: "What makes this different from temporary Christmas lights?",
      description: "Temporary Christmas lights are plastic strands held by clips that must be put up and taken down annually. Atlanta Permanent Lights is a commercial-grade, IP68 waterproof architectural lighting system installed once permanently. It gives you 2700K warm white everyday lighting plus millions of holiday and sports colors at the push of a button."
    },
    {
      title: "How do I control the light colors and schedules?",
      description: "Everything is controlled through our free iOS and Android mobile app. You can pick preset themes (Christmas, 4th of July, Falcons, Bulldogs), customize individual light colors, adjust brightness, set automatic timers, or build dynamic color-changing animations."
    },
    {
      title: "How long does installation take?",
      description: "Most residential roofline installations are completed in a single day by our certified installation team, with zero disruption to your daily routine."
    },
    {
      title: "What warranty and service support do you offer?",
      description: "We provide a comprehensive multi-year warranty on all lights, tracks, controllers, and wiring. Because we are locally based in North Atlanta, direct service and support are always just a phone call away at (404) 445-8837."
    }
  ],
  ariaLabel,
  className,
}: FaqCrossAccordionProps) {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)] items-end mb-12">
          {tag && (
            <div className="lg:col-span-3">
              <p className="font-mono text-xs uppercase font-bold tracking-[0.22em] text-[var(--primary-cta)] leading-none mb-2">
                {tag}
              </p>
            </div>
          )}
          <div className="lg:col-span-6">
            <h2 className="font-heading text-[length:var(--text-h2)] font-normal uppercase tracking-tight leading-tight">
              {title}
            </h2>
          </div>
          {description && (
            <div className="lg:col-span-3">
              <p className="text-xs text-muted-foreground font-light leading-relaxed">
                {description}
              </p>
            </div>
          )}
        </div>

        <div className="h-px w-full bg-border mb-8" />

        {/* Accordion Rows */}
        <ul className="flex flex-col">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-${index}`;
            return (
              <li key={index} className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="group grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-start gap-x-[var(--gap)] py-[clamp(1.25rem,2.4vw,2rem)] text-left transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)] lg:grid-cols-12"
                >
                  <p
                    aria-hidden="true"
                    className="pt-[0.3em] font-mono text-xs tabular-nums text-muted-foreground lg:col-span-2"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  
                  <p
                    className={cn(
                      "min-w-0 font-heading text-[length:var(--text-h3)] font-normal leading-[1.25] tracking-tight transition-colors duration-300 lg:col-span-8 lg:col-start-3",
                      isOpen ? "text-[var(--primary-cta)]" : "text-foreground group-hover:text-[var(--primary-cta)]"
                    )}
                  >
                    {item.title}
                  </p>

                  <motion.svg
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.4, ease }}
                    className="mt-[0.35em] size-4 shrink-0 justify-self-end text-[var(--primary-cta)] lg:col-span-2 lg:col-start-11"
                  >
                    <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.4" />
                  </motion.svg>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-[2.5rem_1fr] gap-x-[var(--gap)] pb-[clamp(1.5rem,2.4vw,2rem)] lg:grid-cols-12">
                        <p className="col-start-2 max-w-[38rem] text-xs text-muted-foreground font-light leading-relaxed lg:col-span-8 lg:col-start-3">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
