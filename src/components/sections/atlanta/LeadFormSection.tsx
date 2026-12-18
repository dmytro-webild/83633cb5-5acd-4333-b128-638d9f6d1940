import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";

export default function LeadFormSection() {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;

  useEffect(() => {
    const scriptId = "jobber-work-request-script";
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js";
    script.setAttribute("clienthub_id", "27a23891-31f0-4b91-b63c-a7424db6d937-5458190");
    script.setAttribute("form_url", "https://clienthub.getjobber.com/client_hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/work_request/embedded_work_request_form?form_id=5458190");
    script.async = true;

    document.body.appendChild(script);

    return () => {
      const s = document.getElementById(scriptId);
      if (s) {
        s.remove();
      }
    };
  }, []);

  return (
    <section id="contact" className="relative py-[var(--section-space)] text-foreground overflow-hidden">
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
            Zero-Obligation Consultation
          </motion.p>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="font-heading text-[length:var(--text-h2)] font-normal uppercase tracking-tight text-balance mb-4"
          >
            REQUEST A FREE ESTIMATE
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.2 }}
            className="text-muted-foreground text-[length:var(--text-body-lg)] text-balance leading-relaxed font-light"
          >
            Ready to upgrade your home with custom permanent roofline lighting? Contact our North Atlanta team today for a free on-site design consultation and exact quote.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Details & Service Area */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 flex flex-col gap-6 shadow-xl">
              <h3 className="font-heading text-xl font-normal text-foreground border-b border-border/60 pb-4">
                Atlanta Permanent Lights
              </h3>

              {/* Click to Call Card */}
              <a
                href="tel:4044458837"
                className="group flex items-center gap-4 p-4 rounded-2xl border border-[color-mix(in_srgb,var(--primary-cta)_40%,transparent)] bg-[color-mix(in_srgb,var(--primary-cta)_10%,transparent)] transition-all hover:bg-[color-mix(in_srgb,var(--primary-cta)_20%,transparent)]"
              >
                <div className="size-12 rounded-full bg-[var(--primary-cta)] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="size-5" />
                </div>
                <div>
                  <span className="kit-label text-[var(--primary-cta)] block text-[10px]">
                    Direct Click-to-Call
                  </span>
                  <span className="font-heading text-xl font-normal text-foreground">
                    (404) 445-8837
                  </span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:info@atlantapermanentlights.com"
                className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-background/50 hover:border-[var(--primary-cta)]/50 transition-colors text-xs"
              >
                <div className="size-10 rounded-full bg-card border border-border flex items-center justify-center text-[var(--primary-cta)] shrink-0">
                  <Mail className="size-4" />
                </div>
                <div>
                  <span className="text-muted-foreground block text-[10px] font-mono uppercase">Email Enquiries</span>
                  <span className="font-medium text-foreground">info@atlantapermanentlights.com</span>
                </div>
              </a>

              {/* Service Areas */}
              <div className="flex flex-col gap-3 pt-2 border-t border-border/60 text-xs">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="size-4 text-[var(--primary-cta)] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-foreground block mb-1">Primary Service Communities:</span>
                    <p className="leading-relaxed font-light">
                      North Atlanta, Marietta, Cobb County, Alpharetta, Roswell, Sandy Springs, Johns Creek, Buckhead, Dunwoody, Smyrna, and surrounding areas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border/50 text-[11px] text-muted-foreground font-sans">
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-[var(--primary-cta)] shrink-0" />
                  <span>24-Hour Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[var(--primary-cta)] shrink-0" />
                  <span>Licensed & Insured</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card/60 p-5 text-xs text-muted-foreground leading-relaxed font-light">
              <p className="font-mono text-foreground uppercase tracking-wider text-[11px] mb-1">Commercial & Residential Projects</p>
              We provide tailored roofline measurements for single-family residences, townhomes, clubhouses, and commercial properties.
            </div>
          </motion.div>

          {/* Right Column: Embedded Jobber Form */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 backdrop-blur-xl shadow-2xl relative">
              <h3 className="font-heading text-[length:var(--text-h3)] font-normal uppercase mb-2">Request Your Custom Quote</h3>
              <p className="text-xs text-muted-foreground mb-6 font-light">
                Fill out the quick form below and our local lighting technician will follow up with exact pricing.
              </p>

              <link
                rel="stylesheet"
                href="https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css"
                media="screen"
              />
              <div
                id="27a23891-31f0-4b91-b63c-a7424db6d937-5458190"
                className="w-full min-h-[450px]"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
