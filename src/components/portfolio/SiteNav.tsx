import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navLinks, profile } from "@/content/portfolio";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-background/10 bg-foreground/95 text-background backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="font-display text-xl tracking-tight"
        >
          {profile.nameStem}
          <span className="text-primary-soft">.</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm text-background/75 transition-colors hover:text-background"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-primary-soft transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-background/30 text-background transition-colors hover:border-background lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-background/15 px-6 pt-2 pb-6 lg:hidden"
        >
          <ul className="animate-in fade-in slide-in-from-top-2 duration-300">
            {navLinks.map((link, index) => (
              <li key={link.href} className="border-b border-background/15">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-display text-2xl"
                >
                  <span className="font-sans text-xs text-primary-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
