import { motion, useReducedMotion } from "motion/react";
import { Phone, Mail, MapPin } from "lucide-react";
import { TransparentLogo } from "@/components/ui/TransparentLogo";

type FooterGlowWordmarkProps = {
  brand?: string;
  note?: string;
  columns?: { title: string; links: { text: string; href: string }[] }[];
  copyright?: string;
  className?: string;
};

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

export default function FooterGlowWordmark({
  note = "Atlanta Permanent Lights provides commercial-grade permanent roofline lighting systems for luxury homes throughout North Atlanta, Marietta, Cobb County & surrounding communities.",
  columns = [
    {
      title: "Pages",
      links: [
        { text: "Home", href: "/" },
        { text: "Our System", href: "/system" },
        { text: "Project Gallery", href: "/gallery" },
        { text: "About Us", href: "/about" },
        { text: "Request Free Estimate", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
      ],
    },
    {
      title: "Lighting Solutions",
      links: [
        { text: "Warm White Architectural", href: "/system#warm-white" },
        { text: "Invisible Track System", href: "/system#invisible-track" },
        { text: "Holiday & Seasonal Colors", href: "/gallery" },
        { text: "Game Day Presets", href: "/gallery" },
        { text: "Smart App Control", href: "/system#app-control" },
      ],
    },
    {
      title: "Service Areas",
      links: [
        { text: "Marietta & Cobb County", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
        { text: "North Atlanta & Buckhead", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
        { text: "Alpharetta & Roswell", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
        { text: "Sandy Springs & Dunwoody", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
        { text: "Johns Creek & Cumming", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
      ],
    },
  ],
  copyright = "© 2026 Atlanta Permanent Lights. All rights reserved.",
  className,
}: FooterGlowWordmarkProps) {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;

  return (
    <footer aria-label="Footer" className={`relative overflow-hidden text-foreground border-t border-border pt-16 pb-8 ${className ?? ""}`}>
      <div className="mx-auto w-[var(--container)]">
        
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12 mb-12">
          {/* Left: Brand Logo & Contacts */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <a href="/" className="inline-block">
              <TransparentLogo
                src={LOGO_URL}
                alt="Atlanta Permanent Lights"
                className="h-16 w-auto object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
              />
            </a>
            
            <p className="font-mono text-xs uppercase font-bold tracking-[0.2em] text-[var(--primary-cta)] mt-1">
              Architectural Illumination
            </p>

            <p className="text-balance text-xs leading-relaxed text-muted-foreground font-light max-w-md">
              {note}
            </p>

            {/* Direct Contact Pill List */}
            <div className="mt-2 flex flex-col gap-3 text-xs">
              <a
                href="tel:4044458837"
                className="flex items-center gap-3 font-mono text-[var(--primary-cta)] transition-colors hover:text-[#f7e8b5]"
              >
                <div className="size-8 rounded-full bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] border border-[color-mix(in_srgb,var(--primary-cta)_30%,transparent)] flex items-center justify-center">
                  <Phone className="size-3.5" />
                </div>
                <span>(404) 445-8837</span>
              </a>

              <a
                href="mailto:info@atlantapermanentlights.com"
                className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground font-sans"
              >
                <div className="size-8 rounded-full bg-card border border-border flex items-center justify-center text-[var(--primary-cta)]">
                  <Mail className="size-3.5" />
                </div>
                <span>info@atlantapermanentlights.com</span>
              </a>

              <div className="flex items-start gap-3 text-muted-foreground text-xs font-light">
                <div className="size-8 rounded-full bg-card border border-border flex items-center justify-center text-[var(--primary-cta)] shrink-0 mt-0.5">
                  <MapPin className="size-3.5" />
                </div>
                <span>North Atlanta, Marietta, Cobb County & Surrounding Communities</span>
              </div>
            </div>
          </div>

          {/* Right: Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h3 className="kit-label text-[var(--primary-cta)]">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.text}>
                      <a href={link.href} className="text-xs text-muted-foreground font-light transition-colors duration-300 hover:text-foreground">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Large Decorative Wordmark */}
        <div className="relative border-t border-border pt-12 pb-6 text-center overflow-hidden">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
            className="font-heading text-[length:clamp(1.75rem,5.5vw,4.5rem)] font-normal uppercase tracking-tight text-foreground/20 select-none whitespace-nowrap"
          >
            ATLANTA PERMANENT LIGHTS
          </motion.p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-sans">
          <p className="font-light">{copyright}</p>
          <div className="flex items-center gap-6">
            <a href="https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" className="hover:text-foreground font-light">Request Free Estimate</a>
            <a href="tel:4044458837" className="font-mono text-[var(--primary-cta)] hover:underline">(404) 445-8837</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
