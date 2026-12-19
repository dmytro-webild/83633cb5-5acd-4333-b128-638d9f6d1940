"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { Phone } from "lucide-react";
import { TransparentLogo } from "@/components/ui/TransparentLogo";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarCrossMarkProps = {
  brand?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  className?: string;
};

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797421109383-xdelxqct.png";

export default function NavbarCrossMark({
  navItems = [
    { name: "Home", href: "/" },
    { name: "Our System", href: "/system" },
    { name: "Project Gallery", href: "/gallery" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
  ],
  primaryButton = { text: "Request Free Estimate", href: "https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new" },
  className,
}: NavbarCrossMarkProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  const { scrollY } = useScroll();
  const shift = useMotionValue(0);
  const hidden = useRef(false);
  const last = useRef(0);

  useMotionValueEvent(scrollY, "change", (value) => {
    const delta = value - last.current;
    last.current = value;
    if (Math.abs(delta) < 4) return;
    const hide = !reduce && value > 160 && delta > 0;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(shift, hide ? -110 : 0, { duration: 0.6, ease: [0.19, 1, 0.22, 1] });
  });

  const y = useTransform(shift, (value) => `${value}%`);

  return (
    <>
      <motion.header
        aria-label="Main"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
        style={{ y }}
        className={`fixed inset-x-0 top-0 z-50 will-change-transform ${className ?? ""}`}
      >
        <div className="absolute inset-0 border-b border-border bg-[var(--background)]/90 backdrop-blur-md shadow-sm" />

        <div className="relative mx-auto flex h-[4.75rem] w-[var(--container)] items-center justify-between gap-[clamp(0.75rem,1.6vw,1.5rem)] lg:h-[5.5rem]">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
            <TransparentLogo
              src={LOGO_URL}
              alt="Atlanta Permanent Lights"
              className="h-13 sm:h-15 w-auto max-w-[250px] object-contain drop-shadow-[0_2px_12px_rgba(35,139,149,0.25)]"
            />
          </a>

          {/* Nav Items */}
          <div className="flex shrink-0 items-center gap-[clamp(1rem,2vw,2.5rem)]">
            {navItems.length > 0 && (
              <ul className="hidden items-center gap-[clamp(1rem,1.8vw,2rem)] lg:flex">
                {navItems.map((item, i) => (
                  <li key={`${i}-${item.href}`}>
                    <a
                      href={item.href}
                      className="whitespace-nowrap text-[length:var(--text-body)] font-normal uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:text-[var(--primary-cta)]"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="hidden items-center gap-4 border-l border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pl-5 lg:flex">
              <a
                href="tel:4044458837"
                className="flex items-center gap-2 text-xs font-medium tracking-wider text-[var(--primary-cta)] transition-colors hover:text-[#f7e8b5]"
              >
                <Phone className="size-3.5" />
                <span>(404) 445-8837</span>
              </a>

              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary min-h-[2.75rem] py-[0.25rem] pl-[1.125rem] pr-[0.25rem] text-xs">
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2.5 lg:hidden">
              <a
                href="tel:4044458837"
                aria-label="Call Atlanta Permanent Lights"
                className="flex size-10 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--primary-cta)_40%,transparent)] bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] text-[var(--primary-cta)]"
              >
                <Phone className="size-4" />
              </a>

              <button
                type="button"
                aria-expanded={open}
                aria-label={open ? "Close Menu" : "Open Menu"}
                onClick={() => setOpen((value) => !value)}
                className="flex size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full text-foreground shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_45%,transparent)]"
              >
                <div aria-hidden="true" className={`h-px w-[1rem] bg-current transition-transform duration-300 ${open ? "rotate-45 translate-y-[3px]" : ""}`} />
                <div aria-hidden="true" className={`h-px w-[1rem] bg-current transition-transform duration-300 ${open ? "-rotate-45 -translate-y-[3px]" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: "-3vh" }}
            animate={{ opacity: 1, y: "0vh" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-3vh" }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-background text-foreground lg:hidden"
          >
            <div className="mx-auto flex h-[4.75rem] w-[var(--container)] shrink-0 items-center justify-between">
              <a href="/" onClick={() => setOpen(false)}>
                <TransparentLogo src={LOGO_URL} alt="Atlanta Permanent Lights" className="h-10 w-auto object-contain" />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex size-[2.75rem] items-center justify-center rounded-full shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_45%,transparent)]"
              >
                <div aria-hidden="true" className="relative size-[1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>

            <div className="mx-auto h-px w-[var(--container)] bg-foreground/15" />

            <ul className="mx-auto mt-[clamp(2rem,6svh,4rem)] flex w-[var(--container)] flex-col gap-[1rem] overflow-y-auto">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="border-b border-border/40 pb-3">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.1 + i * 0.05 }}
                    className="block font-heading text-[length:var(--text-h2)] leading-[1] text-foreground hover:text-[var(--primary-cta)]"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>

            <div className="mx-auto mt-auto flex w-[var(--container)] flex-col gap-3 pb-[max(var(--gutter),env(safe-area-inset-bottom))] pt-[2rem]">
              <a
                href="tel:4044458837"
                className="flex items-center justify-center gap-2 rounded-full border border-border p-3 text-xs font-medium text-[var(--primary-cta)]"
              >
                <Phone className="size-4" />
                <span>Call (404) 445-8837</span>
              </a>

              {primaryButton && (
                <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full justify-between">
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
