import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarCrossMark
          brand="LuminaRoof"
          navItems={[
            {
              name: "Overview",
              href: "#home"
            },
            {
              name: "Design",
              href: "#about"
            },
            {
              name: "Technology",
              href: "#services"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGlowWordmark
          brand="LuminaRoof"
          note="Premium permanent roofline lighting systems custom engineered for modern home architecture."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Architecture",
                  href: "#about"
                },
                {
                  text: "Systems",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Pinterest",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 LuminaRoof Architectural Lighting. All rights reserved."
          wordmark={[
            "LUMINA",
            "ROOF"
          ]}
        />
      </footer>
    </div>
  );
}
