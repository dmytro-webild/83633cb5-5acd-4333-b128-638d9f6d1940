import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
const pad = (n: number) => String(n).padStart(2, "0");

type Testimonial = { quote: string; name: string; role?: string; imageSrc?: string; imageAlt?: string };

type TestimonialGlassQuotesProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

export default function TestimonialGlassQuotes({
  tag = "Homeowner Experiences",
  title = "What North Atlanta Homeowners Say",
  description = "Read why homeowners in Marietta, Buckhead, Alpharetta, and Sandy Springs trust Atlanta Permanent Lights.",
  items = [
    {
      quote: "The system completely transformed our Marietta home exterior. During the day you literally can't see the tracks, but at night it looks like a 5-star luxury resort. Never getting on a ladder again!",
      name: "David & Sarah Miller",
      role: "Marietta Homeowners",
      imageSrc: "https://img.b2bpic.net/free-photo/beautiful-couple-spend-time-summer-park_1157-22448.jpg",
      imageAlt: "Beautiful couple spend time in a summer park",
    },
    {
      quote: "We love switching from warm architectural white during the week to Falcons red on Game Day and red, white, and blue for the 4th of July. The smartphone app is super easy to use.",
      name: "Marcus Vance",
      role: "Buckhead Estate Owner",
      imageSrc: "https://img.b2bpic.net/free-photo/young-successful-businessman-smiling-posing-with-crossed-arms-office_176420-913.jpg",
      imageAlt: "Young successful businessman smiling, posing with crossed arms, over office",
    },
    {
      quote: "The installation was flawless and done in a single afternoon. The custom trim color matched our soffits perfectly. Best upgrade we have ever made to our house.",
      name: "Elena Rostova",
      role: "Alpharetta Homeowner",
      imageSrc: "https://img.b2bpic.net/free-photo/portrait-woman-discussing-work-project-online-meeting-looking-laptop-working-office_1258-195320.jpg",
      imageAlt: "Portrait of woman discussing work project during online meeting looking at laptop working in office",
    },
  ],
  ariaLabel,
  className,
}: TestimonialGlassQuotesProps) {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", duration: reduce ? 0 : 32 });
  const [current, setCurrent] = useState(0);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCurrent(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)] items-end mb-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase font-bold tracking-[0.22em] text-[var(--primary-cta)] leading-none mb-2">
              {tag}
            </p>
          </div>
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

        <div className="h-px w-full bg-border mb-12" />

        {/* Carousel & Counter Controls */}
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap)] items-start">
          <div className="flex items-center justify-between gap-6 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between h-full">
            <div className="flex whitespace-nowrap text-xs font-mono tracking-wider">
              <span className="text-[var(--primary-cta)] font-bold">{pad(current + 1)}</span>
              <span className="text-muted-foreground">{` / ${pad(items.length)}`}</span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                disabled={current === 0}
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:border-[var(--primary-cta)] hover:bg-[var(--primary-cta)] hover:text-black disabled:cursor-default disabled:opacity-30 disabled:hover:bg-card disabled:hover:text-foreground"
              >
                <ArrowLeft className="size-4" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                disabled={current >= items.length - 1}
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:border-[var(--primary-cta)] hover:bg-[var(--primary-cta)] hover:text-black disabled:cursor-default disabled:opacity-30 disabled:hover:bg-card disabled:hover:text-foreground"
              >
                <ArrowRight className="size-4" strokeWidth={1.4} />
              </button>
            </div>
          </div>

          {/* Testimonials Slide Area */}
          <div className="min-w-0 lg:col-span-9 lg:col-start-4">
            <div ref={emblaRef} className="cursor-grab overflow-hidden active:cursor-grabbing">
              <div className="flex">
                {items.map((item, index) => (
                  <figure
                    key={index}
                    className="flex min-w-0 shrink-0 grow-0 basis-full flex-col gap-8 pr-[var(--gap)]"
                  >
                    <motion.blockquote
                      initial={false}
                      animate={reduce || current === index ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 12 }}
                      transition={{ duration: 0.8, ease }}
                      className="max-w-[44rem] text-balance font-heading text-[length:var(--text-h3)] font-normal leading-[1.3] text-foreground"
                    >
                      "{item.quote}"
                    </motion.blockquote>

                    <figcaption className="flex items-center gap-4">
                      {item.imageSrc && (
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-border">
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt ?? item.name}
                            className="absolute inset-0 size-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <p className="text-sm font-sans font-medium text-foreground">{item.name}</p>
                        {item.role && (
                          <p className="text-xs font-mono text-[var(--primary-cta)]">{item.role}</p>
                        )}
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="relative mt-10 h-px bg-border overflow-hidden">
              <motion.div
                animate={{ scaleX: items.length > 1 ? (current + 1) / items.length : 1 }}
                transition={{ duration: 0.5, ease }}
                className="absolute inset-0 origin-left bg-[var(--primary-cta)]"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
