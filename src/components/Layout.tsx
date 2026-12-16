import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarCrossMark
          navItems={[
            { name: "Home", href: "/" },
            { name: "Our System", href: "/system" },
            { name: "Project Gallery", href: "/gallery" },
            { name: "About Us", href: "/about" },
            { name: "Contact", href: "/contact" },
          ]}
          primaryButton={{ text: "Request Free Estimate", href: "/contact" }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGlowWordmark />
      </footer>
    </div>
  );
}
