import AtlantaHeroSection from "@/components/sections/atlanta/AtlantaHeroSection";
import LightingSystemSection from "@/components/sections/atlanta/LightingSystemSection";
import WhyChooseUsSection from "@/components/sections/atlanta/WhyChooseUsSection";
import ProjectGallerySection from "@/components/sections/atlanta/ProjectGallerySection";
import LeadFormSection from "@/components/sections/atlanta/LeadFormSection";
import TestimonialGlassQuotes from "@/components/sections/testimonial/TestimonialGlassQuotes";
import FaqCrossAccordion from "@/components/sections/faq/FaqCrossAccordion";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="AtlantaHeroSection" data-section="home">
        <AtlantaHeroSection />
      </div>

      <div id="gallery-preview" data-webild-section="ProjectGallerySection" data-section="gallery">
        <ProjectGallerySection />
      </div>

      <div id="system-preview" data-webild-section="LightingSystemSection" data-section="system">
        <LightingSystemSection />
      </div>

      <div id="why-us" data-webild-section="WhyChooseUsSection" data-section="why-us">
        <WhyChooseUsSection />
      </div>

      <div id="testimonials" data-webild-section="TestimonialGlassQuotes" data-section="testimonials">
        <TestimonialGlassQuotes
          tag="Homeowner Experiences"
          title="What North Atlanta Homeowners Say"
          description="Read why homeowners in Marietta, Buckhead, Alpharetta, and Sandy Springs trust Atlanta Permanent Lights."
          items={[
            {
              quote: "The system completely transformed our Marietta home exterior. During the day you literally can't see the tracks, but at night it looks like a 5-star luxury resort. Never getting on a ladder again!",
              name: "David & Sarah Miller",
              role: "Marietta Homeowners",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-couple-playing-together-bedroom_1150-12013.jpg",
              imageAlt: "Happy Couple Playing together in the bedroom",
            },
            {
              quote: "We love switching from warm architectural white during the week to Falcons red on Game Day and red, white, and blue for the 4th of July. The smartphone app is super easy to use.",
              name: "Marcus Vance",
              role: "Buckhead Estate Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-businessman-working-his-office-businessperson-professional-environment_482257-32722.jpg",
              imageAlt: "Smiling Businessman working in his office. Businessperson in professional environment",
            },
            {
              quote: "The installation was flawless and done in a single afternoon. The custom trim color matched our soffits perfectly. Best upgrade we have ever made to our house.",
              name: "Elena Rostova",
              role: "Alpharetta Homeowner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-confident-businesswoman-smiling_23-2148452708.jpg",
              imageAlt: "Portrait of confident businesswoman smiling",
            },
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-section="faq">
        <FaqCrossAccordion
          tag="Frequently Asked Questions"
          title="Everything You Need to Know"
          description="Common questions about our commercial permanent roofline lighting systems in Atlanta."
          items={[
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
          ]}
        />
      </div>

      <div id="contact-section" data-webild-section="LeadFormSection" data-section="contact">
        <LeadFormSection />
      </div>
    </>
  );
}