import LightingSystemSection from "@/components/sections/atlanta/LightingSystemSection";
import WhyChooseUsSection from "@/components/sections/atlanta/WhyChooseUsSection";
import LeadFormSection from "@/components/sections/atlanta/LeadFormSection";
import { ShieldCheck, Smartphone, Sliders, Layers } from "lucide-react";
import { TransparentLogo } from "@/components/ui/TransparentLogo";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

export default function SystemPage() {
  return (
    <>
      {/* System Hero Header */}
      <section className="relative pt-28 pb-16 bg-[var(--background)] text-foreground border-b border-border/70 overflow-hidden">
        <div className="mx-auto w-[var(--container)]">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <TransparentLogo src={LOGO_URL} alt="Atlanta Permanent Lights" className="h-10 w-auto object-contain" />
              <span className="text-xs uppercase font-semibold text-[var(--primary-cta)] tracking-wider">Commercial Grade Engineering</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              OUR PERMANENT LIGHTING SYSTEM
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Designed for performance, architectural elegance, and long-term durability. Discover why Atlanta Permanent Lights is the gold standard for roofline lighting in North Atlanta.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href="https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" className="btn-primary text-xs px-6 py-3 font-semibold">
                Request Free Estimate
              </a>
              <a href="tel:4044458837" className="btn-secondary text-xs px-6 py-3">
                Call (404) 445-8837
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Lighting System Breakdown */}
      <div id="invisible-track">
        <LightingSystemSection />
      </div>

      {/* App & Automation Spotlight */}
      <section id="app-control" className="py-20 bg-[var(--muted)] text-foreground">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-xs uppercase tracking-widest font-semibold px-4 py-1.5 rounded-full border border-[var(--primary-cta)]/40 bg-[var(--primary-cta)]/10 text-[var(--primary-cta)] w-fit">
                Smart Home Technology
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl font-bold">
                Complete Smartphone App Control
              </h2>

              <p className="text-muted-foreground text-sm leading-relaxed text-balance">
                Our smartphone app gives you total command of your home exterior lighting from anywhere in the world. Whether you want subtle warm white light for a quiet evening or vibrant dynamic effects for a neighborhood party, control is at your fingertips.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border bg-card/80 flex flex-col gap-2">
                  <Smartphone className="size-6 text-[var(--primary-cta)]" />
                  <h4 className="font-bold text-sm">iOS & Android App</h4>
                  <p className="text-xs text-muted-foreground">Easy setup with intuitive color pickers, palette saving, and zone control.</p>
                </div>

                <div className="p-4 rounded-xl border border-border bg-card/80 flex flex-col gap-2">
                  <Sliders className="size-6 text-[var(--primary-cta)]" />
                  <h4 className="font-bold text-sm">Timers & Scheduling</h4>
                  <p className="text-xs text-muted-foreground">Automate lights to turn on at dusk, dim at midnight, and turn off at sunrise.</p>
                </div>

                <div className="p-4 rounded-xl border border-border bg-card/80 flex flex-col gap-2">
                  <Layers className="size-6 text-[var(--primary-cta)]" />
                  <h4 className="font-bold text-sm">Architectural Zones</h4>
                  <p className="text-xs text-muted-foreground">Control front gables, rear patio, dormers, and side rooflines independently.</p>
                </div>

                <div className="p-4 rounded-xl border border-border bg-card/80 flex flex-col gap-2">
                  <ShieldCheck className="size-6 text-[var(--primary-cta)]" />
                  <h4 className="font-bold text-sm">Cloud Sync & Security</h4>
                  <p className="text-xs text-muted-foreground">Secure connection with over-the-air updates for continuous new features.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative max-w-md w-full rounded-2xl border border-border bg-card p-6 shadow-xl">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border/80 mb-4 relative">
                  <img
                    src="https://img.b2bpic.net/free-photo/person-sitting-house-with-automation-light-system_482257-9704.jpg"
                    alt="Person sitting in house with automation light system"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-semibold text-foreground">Intuitive App Interface for iPhone & Android</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 text-xs">
                  <div className="flex items-center justify-between py-2 border-b border-border/60">
                    <span className="text-muted-foreground">App Control Type</span>
                    <span className="font-semibold text-foreground">Bluetooth & Wi-Fi Enabled</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border/60">
                    <span className="text-muted-foreground">Color Channels</span>
                    <span className="font-semibold text-[var(--primary-cta)]">RGBW (True Warm White + 16M Colors)</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-muted-foreground">Preset Library</span>
                    <span className="font-semibold text-foreground">100+ Pre-built Holiday & Game Day Scenes</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <WhyChooseUsSection />

      {/* Quote Form */}
      <LeadFormSection />
    </>
  );
}