import LeadFormSection from "@/components/sections/atlanta/LeadFormSection";
import FaqCrossAccordion from "@/components/sections/faq/FaqCrossAccordion";
import { TransparentLogo } from "@/components/ui/TransparentLogo";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

export default function ContactPage() {
  return (
    <>
      {/* Contact Header */}
      <section className="relative pt-28 pb-16 bg-[var(--background)] text-foreground border-b border-border/70 overflow-hidden">
        <div className="mx-auto w-[var(--container)]">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <TransparentLogo src={LOGO_URL} alt="Atlanta Permanent Lights" className="h-10 w-auto object-contain" />
              <span className="text-xs uppercase font-semibold text-[var(--primary-cta)] tracking-wider">Get In Touch</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              CONTACT & ESTIMATE REQUEST
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              We look forward to illuminating your home. Contact our Atlanta team directly by phone, email, or by filling out the quote request form below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Contact Card */}
      <LeadFormSection />

      {/* Quick FAQ */}
      <div id="contact-faq">
        <FaqCrossAccordion
          tag="Estimate Questions"
          title="Common Questions Before Getting a Quote"
          items={[
            {
              title: "Are consultations completely free?",
              description: "Yes! We provide 100% free, no-obligation consultations and digital estimates for homeowners throughout North Atlanta, Marietta, Cobb County, and surrounding communities."
            },
            {
              title: "What information do you need for a roofline estimate?",
              description: "Simply share your address and basic home details (such as whether your home is 1, 2, or 3 stories). We measure rooflines accurately via high-resolution satellite imagery or perform an in-person site visit."
            },
            {
              title: "Can I call directly to schedule?",
              description: "Absolutely! Give us a call at (404) 445-8837 to speak with our local team immediately."
            }
          ]}
        />
      </div>
    </>
  );
}