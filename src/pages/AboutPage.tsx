import LeadFormSection from "@/components/sections/atlanta/LeadFormSection";
import { ShieldCheck, CheckCircle2, Phone } from "lucide-react";
import { TransparentLogo } from "@/components/ui/TransparentLogo";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "On-Site Consultation & Design",
    description: "We evaluate your home's gables, soffits, and architectural lines to provide an accurate, transparent digital quote.",
  },
  {
    step: "02",
    title: "Custom Soffit Track Matching",
    description: "We select custom powder-coated aluminum channels matched to your trim so the system is virtually invisible by day.",
  },
  {
    step: "03",
    title: "Clean Professional Installation",
    description: "Our certified technicians secure every track cleanly, hide all power feeds, and ensure IP68 weatherproofing.",
  },
  {
    step: "04",
    title: "App Setup & Custom Presets",
    description: "We configure your smartphone app, program your favorite architectural warm white levels and holiday presets, and train you on control.",
  },
  {
    step: "05",
    title: "Ongoing Local Warranty Support",
    description: "Enjoy peace of mind with our multi-year local warranty. If you ever need support, our Atlanta team is a phone call away.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* About Header */}
      <section className="relative pt-28 pb-16 bg-[var(--background)] text-foreground border-b border-border/70 overflow-hidden">
        <div className="mx-auto w-[var(--container)]">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <TransparentLogo src={LOGO_URL} alt="Atlanta Permanent Lights" className="h-10 w-auto object-contain" />
              <span className="text-xs uppercase font-semibold text-[var(--primary-cta)] tracking-wider">Local Atlanta Specialists</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              ABOUT ATLANTA PERMANENT LIGHTS
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are North Atlanta's premier permanent architectural roofline lighting company, helping luxury homeowners eliminate dangerous ladder climbing while elevating their property's beauty 365 days a year.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Mission Section */}
      <section className="py-20 bg-[var(--muted)] text-foreground">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary-cta)]">
                Our Mission & Standards
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                Architectural Excellence That Lasts a Lifetime
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed text-balance">
                Founded with a singular commitment: to deliver commercial-grade permanent lighting engineered specifically for upscale residential architecture. Unlike generic Christmas lighting installers or DIY strip light kits, we focus exclusively on custom low-profile track systems that integrate seamlessly into your home.
              </p>

              <div className="flex flex-col gap-3 text-xs text-foreground/90">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-[var(--primary-cta)] shrink-0" />
                  <span><strong>Zero Daytime Clutter:</strong> Custom color-matched soffit tracks hide all bulbs and wires.</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-[var(--primary-cta)] shrink-0" />
                  <span><strong>Warm White Everyday Elegance:</strong> 2700K warm white architectural illumination every night.</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-[var(--primary-cta)] shrink-0" />
                  <span><strong>Instant Holiday & Game Day Themes:</strong> Atlanta Falcons, Georgia Bulldogs, 4th of July & Christmas presets.</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <a href="https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" className="btn-primary text-xs px-6 py-3">
                  Request Free Estimate
                </a>
                <a href="tel:4044458837" className="flex items-center gap-2 text-xs font-semibold text-[var(--primary-cta)]">
                  <Phone className="size-4" />
                  (404) 445-8837
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl">
                <img
                  src="https://img.b2bpic.net/free-photo/modern-building-exterior-night-with-warm-uplighting_84443-74861.jpg"
                  alt="Modern Building Exterior at Night with Warm Uplighting"
                  className="w-full h-80 object-cover"
                />
                <div className="p-6 bg-card border-t border-border flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-foreground block">Serving North Atlanta & Cobb County</span>
                    <span className="text-muted-foreground">Marietta • Buckhead • Alpharetta • Roswell • Sandy Springs</span>
                  </div>
                  <ShieldCheck className="size-8 text-[var(--primary-cta)]" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-20 bg-[var(--background)] text-foreground border-t border-border/60">
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold px-4 py-1.5 rounded-full border border-[var(--primary-cta)]/40 bg-[var(--primary-cta)]/10 text-[var(--primary-cta)] mb-4">
              Turnkey Experience
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">
              OUR 5-STEP INSTALLATION PROCESS
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed text-balance">
              From your initial consultation to the final app setup, we make upgrading your roofline effortless and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((proc, i) => (
              <div key={i} className="rounded-xl border border-border/80 bg-card p-5 flex flex-col justify-between">
                <div>
                  <span className="font-heading text-3xl font-bold text-[var(--primary-cta)] block mb-3">
                    {proc.step}
                  </span>
                  <h3 className="font-heading text-base font-bold mb-2 text-foreground">
                    {proc.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {proc.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <LeadFormSection />
    </>
  );
}