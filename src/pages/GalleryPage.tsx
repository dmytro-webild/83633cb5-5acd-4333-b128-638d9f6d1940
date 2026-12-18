import ProjectGallerySection from "@/components/sections/atlanta/ProjectGallerySection";
import LeadFormSection from "@/components/sections/atlanta/LeadFormSection";
import { Sparkles, Camera } from "lucide-react";
import { TransparentLogo } from "@/components/ui/TransparentLogo";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

export default function GalleryPage() {
  return (
    <>
      {/* Gallery Header */}
      <section className="relative pt-28 pb-16 bg-[var(--background)] text-foreground border-b border-border/70 overflow-hidden">
        <div className="mx-auto w-[var(--container)]">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <TransparentLogo src={LOGO_URL} alt="Atlanta Permanent Lights" className="h-10 w-auto object-contain" />
              <span className="text-xs uppercase font-semibold text-[var(--primary-cta)] tracking-wider">Project Portfolio</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              PROJECT GALLERY
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore high-resolution photography of our luxury roofline lighting installations across North Atlanta, Marietta, Cobb County, Buckhead, and Alpharetta.
            </p>

            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
              <div className="flex items-center gap-1.5">
                <Camera className="size-4 text-[var(--primary-cta)]" />
                <span>Real Atlanta Completed Installations</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-[var(--primary-cta)]" />
                <span>Filterable By Lighting Theme</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery Section */}
      <ProjectGallerySection />

      {/* Quote Request Form */}
      <LeadFormSection />
    </>
  );
}