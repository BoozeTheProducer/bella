"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, LINKS, PROJECT_NAME, TICKER } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-border bg-background/70 backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8 md:py-5">
        <a
          href="#"
          className="text-sm font-semibold tracking-[0.12em] text-white uppercase transition-opacity duration-500 hover:opacity-60"
        >
          <span className="text-[#C9A44D]">{TICKER}</span> - {PROJECT_NAME}
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted transition-colors duration-500 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button
            href={LINKS.pumpFun}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
          >
            Buy $BELLA
          </Button>
        </div>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-px w-5 bg-white transition-all duration-500 ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
          <span className={`block h-px w-5 bg-white transition-all duration-500 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-5 bg-white transition-all duration-500 ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3.5 text-base text-muted transition-colors duration-500 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 px-4">
                <Button
                  href={LINKS.pumpFun}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  Buy $BELLA
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
