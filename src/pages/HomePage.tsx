import HeroGlassCube from "@/components/sections/hero/HeroGlassCube";
import AboutGlowStatement from "@/components/sections/about/AboutGlowStatement";
import ServicesGlassFacets from "@/components/sections/features/ServicesGlassFacets";
import TestimonialGlassQuotes from "@/components/sections/testimonial/TestimonialGlassQuotes";
import FaqCrossAccordion from "@/components/sections/faq/FaqCrossAccordion";
import ContactGlassForm from "@/components/sections/contact/ContactGlassForm";
import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import LoaderGlowRise from "@/components/loaders/LoaderGlowRise";

export default function HomePage() {
  return (
    <>
      <FacetGlowBackdrop

      />

      <LoaderGlowRise
        wordmark={[
          "LuminaRoof"
        ]}
        introDelay={1.3}
      />

      <div id="home" data-webild-section="HeroGlassCube" data-webild-section-id="HeroGlassCube-1" data-section="home">
        <HeroGlassCube
          titleLines={[
            {
              text: "Elegant roof"
            },
            {
              text: "lighting systems"
            }
          ]}
          primaryButton={{
            text: "Explore Systems",
            href: "#services"
          }}
          tag="Smart Lighting"
          statement="Brilliance engineered for your home."
          label="Permanent Lighting"
          description="Smart and durable roofline lighting designed to elevate your curb appeal."
          shape="cube"
          introDelay={1.3}
        />
      </div>

      <div id="about" data-webild-section="AboutGlowStatement" data-webild-section-id="AboutGlowStatement-1" data-section="about">
        <AboutGlowStatement
          tag="Our Philosophy"
          title="Lighting That Enhances Your Architecture. We specialize in custom-fit low-profile LED systems that disappear during the day and illuminate your roofline at night."
          items={[
            {
              title: "15+ Years Experience",
              description: "Fifteen years designing clean architectural lighting built to withstand harsh weather year-round."
            },
            {
              title: "500+ Home Installations",
              description: "Over five hundred residences enhanced with discrete tracks and customizable smart light scenes."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/gray-building-with-hall-lights-that-are-turned_250224-82.jpg"
          imageAlt="modern building exterior with accent lighting"
          primaryButton={{
            text: "Explore Services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesGlassFacets" data-webild-section-id="ServicesGlassFacets-1" data-section="services">
        <ServicesGlassFacets
          tag="Why Lumina"
          title="Engineered for Excellence"
          description="Beyond beauty, our lighting systems provide reliability, efficiency, and full architectural control for modern homes."
          items={[
            {
              title: "Objects",
              description: "Vases, bowls and weights in small runs of fifty.",
              imageSrc: "https://images.pexels.com/photos/1566308/pexels-photo-1566308.jpeg?auto=compress&w=900",
              imageAlt: "A ceramic piece on a counter",
              href: "#"
            },
            {
              title: "Lighting",
              description: "Cast glass shades that colour a room from inside.",
              imageSrc: "https://images.pexels.com/photos/9218551/pexels-photo-9218551.jpeg?auto=compress&w=900",
              imageAlt: "A minimal desk by a big window",
              href: "#"
            },
            {
              title: "Commissions",
              description: "One piece, made for one space, from the first sketch.",
              imageSrc: "https://images.pexels.com/photos/4968683/pexels-photo-4968683.jpeg?auto=compress&w=900",
              imageAlt: "Colour swatches on marble",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag="Client Stories"
          title="What Our Homeowners Say"
          items={[
            {
              quote: "The system completely transformed our home exterior. It is subtle during the day and breathtaking at night.",
              name: "James Brooks",
              role: "Homeowner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-modern-man-cleaning-doing-household-chores_23-2151468746.jpg",
              imageAlt: "man cleaning modern light bulbs"
            },
            {
              quote: "Finally, a lighting solution that compliments modern architectural lines seamlessly without bulky fixtures.",
              name: "Leah Shaw",
              role: "Homeowner",
              imageSrc: "https://img.b2bpic.net/free-photo/pretty-woman-drinking-wine-rooftop-dawn_23-2148266897.jpg",
              imageAlt: "Pretty woman drinking wine on rooftop at dawn"
            },
            {
              quote: "Changing light colors for holidays or sports games through the smart app is incredibly fun and intuitive.",
              name: "Andre Okafor",
              role: "Homeowner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-drinking-coffee-night_1157-16834.jpg",
              imageAlt: "woman drinking coffee at night"
            },
            {
              quote: "Adding permanent architectural roofline lighting was the best upgrade for our curb appeal by far.",
              name: "Jessica Coleman",
              role: "Homeowner",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-outside-night-street-with-lights_1303-17056.jpg",
              imageAlt: "Young woman outside the night street with lights"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag="Common Questions"
          title="Everything You Need to Know"
          description="Answers to common queries regarding our permanent roofline lighting systems."
          items={[
            {
              title: "How long does installation take?",
              description: "Most residential roofline installations are completed in a single day by our certified technicians."
            },
            {
              title: "Is the system visible during the day?",
              description: "Our low-profile tracks are custom color-matched to your soffit, making them virtually invisible when turned off."
            },
            {
              title: "Are the lights weather-proof?",
              description: "Yes, our systems carry an IP68 waterproof rating, engineered to endure heavy rain, snow, ice, and extreme thermal changes."
            },
            {
              title: "Can I control individual lights and colors?",
              description: "Yes, every architectural bulb is individually addressable through our smartphone app, allowing custom schedules and scenes."
            },
            {
              title: "What is the expected lifespan of the lighting system?",
              description: "Our commercial-grade LEDs are rated for up to 50,000 operational hours and backed by a comprehensive multi-year warranty."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title="Request Your Custom Consultation"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Enter your full name"
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "name@example.com"
            },
            {
              name: "message",
              label: "Project Details",
              type: "textarea",
              placeholder: "Tell us about your home"
            }
          ]}
          buttonText="Request Consultation"
          successText="Thank you. Our lighting specialist will contact you within 24 hours."
          imageSrc="https://img.b2bpic.net/free-photo/full-shot-man-sitting-roof_23-2149343640.jpg"
          imageAlt="Full shot man sitting on roof"
          sendingText="Sending request..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
