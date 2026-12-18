import { motion, useReducedMotion } from "motion/react";
import { useSiteForm } from "@/components/kit/submitForm";
import { Phone, Mail, MapPin, CheckCircle, Clock, ShieldCheck } from "lucide-react";

export default function LeadFormSection() {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;
  const form = useSiteForm();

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

          {/* Right Column: Interactive Quote Form */}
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

              {form.sent ? (
                <div className="py-12 px-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-center flex flex-col items-center gap-4">
                  <div className="size-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle className="size-8" />
                  </div>
                  <h4 className="font-heading text-2xl font-normal text-foreground">Estimate Request Received!</h4>
                  <p className="text-xs text-muted-foreground max-w-md font-light leading-relaxed">
                    Thank you. Our Atlanta Permanent Lights team has received your request and will contact you within 24 hours. For immediate service, call us at (404) 445-8837.
                  </p>
                </div>
              ) : (
                <form onSubmit={form.onSubmit} className="flex flex-col gap-4">
                  {form.honeypot}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Robert Vance"
                        className="w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--primary-cta)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder=""
                        className="w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--primary-cta)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--primary-cta)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                        City / Community *
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        placeholder="e.g. Marietta, Alpharetta, Buckhead"
                        className="w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--primary-cta)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                      Lighting Preferences
                    </label>
                    <select
                      name="interest"
                      className="w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-xs text-foreground focus:border-[var(--primary-cta)] focus:outline-none"
                    >
                      <option value="Warm White Everyday Architectural">Warm White Everyday Architectural</option>
                      <option value="Full RGBW Holiday & Seasonal Package">Full RGBW Holiday & Seasonal Package</option>
                      <option value="Game Day & Accent Lighting">Game Day & Accent Lighting</option>
                      <option value="Whole House Roofline & Patio Package">Whole House Roofline & Patio Package</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                      Property Address / Project Details
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tell us about your home (number of stories, approximate roofline feet, or preferred timeline)..."
                      className="w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--primary-cta)] focus:outline-none"
                    />
                  </div>

                  {form.failed && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-sans">
                      {form.error || "Unable to send request. Please check your connection or call (404) 445-8837."}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary w-full justify-between mt-2"
                  >
                    <span className="btn-label">{form.sending ? "Submitting Estimate Request..." : "Submit Estimate Request"}</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
