import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import TextColorFillOnScroll from "@/components/animation/TextColorFillOnScroll";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Fact = { title: string; description?: string };

type AboutGlowStatementProps = {
  tag?: string;
  title?: string;
  items?: Fact[];
  imageSrc?: string;
  imageAlt?: string;
  primaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const AboutGlowStatement = ({
  tag = "Studio",
  title = "We cast glass objects by hand in a small studio by the river, one colour at a time, and we only make what we would keep ourselves.",
  items = [
    { title: "Since 2011", description: "Six makers, two furnaces and a slow way of working that has not changed." },
    { title: "Made to last", description: "Every piece is annealed for a full day so it holds up to decades of use." },
  ],
  imageSrc = "https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&w=1000",
  imageAlt = "Sketches and a model on a desk",
  primaryButton = { text: "Visit the studio", href: "#contact" },
  ariaLabel,
  className,
}: AboutGlowStatementProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? tag ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="relative flex flex-col gap-y-4">
          {tag && <p className="text-[length:var(--text-label)] text-muted-foreground lg:absolute lg:left-0 lg:top-[0.75em]">{tag}</p>}
          <TextColorFillOnScroll
            tag="h2"
            text={title}
            dimmed={reduce ? 1 : 0.22}
            offset={["start 0.85", "end 0.45"]}
            className={cn("text-balance text-[length:var(--text-h2)] leading-[1.12] normal-case tracking-[-0.025em]", tag && "lg:indent-[calc(25%+var(--gap)/4)]")}
          />
        </div>
        <motion.div aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "0px 0px -6% 0px" }} transition={{ duration: kit.slow, ease: kit.ease }} className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border" />
        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {imageSrc && (
            <motion.div initial={reduce ? "show" : "hide"} whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }} className="lg:col-span-5">
              <motion.div
                variants={{ hide: { clipPath: "inset(100% 0% 0% 0% round var(--radius-image))" }, show: { clipPath: "inset(0% 0% 0% 0% round var(--radius-image))" } }}
                transition={{ duration: kit.slow, ease: kit.ease }}
              >
                <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="aspect-[4/3] rounded-[var(--radius-image)]" />
              </motion.div>
            </motion.div>
          )}
          <div className={cn("flex flex-col gap-10 lg:justify-end", imageSrc ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-9 lg:col-start-4")}>
            {items.length > 0 && (
              <ul className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-8 sm:grid-cols-2">
                {items.map((item, index) => (
                  <BlurReveal as="li" key={index} delay={(index % 2) * 0.08} margin="0px" duration={0.8} className="flex min-w-0 flex-col gap-3 border-t border-border pt-5">
                    <p className="text-[length:var(--text-label)] tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.05] [overflow-wrap:anywhere]">{item.title}</h3>
                    {item.description && <p className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{item.description}</p>}
                  </BlurReveal>
                ))}
              </ul>
            )}
            {primaryButton && (
              <BlurReveal delay={0.16}>
                <a href={primaryButton.href} className="btn-primary">
                  {primaryButton.text}
                </a>
              </BlurReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutGlowStatement;
