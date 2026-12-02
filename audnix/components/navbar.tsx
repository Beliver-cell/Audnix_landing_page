"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const closeMenu = (label: string) => {
    setActiveItem(label);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-6xl rounded-2xl border border-sky-100/90 bg-white/90 px-4 py-3 shadow-[0_16px_50px_-20px_rgba(14,165,233,0.35)] backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          <a
            href="#home"
            aria-label="Audnix home"
            onClick={() => closeMenu("Home")}
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span className="relative size-10 overflow-hidden rounded-xl ring-1 ring-sky-200">
              <Image
                src="/logo.jpeg"
                alt=""
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </span>
            <span className="text-lg font-bold tracking-tight text-sky-950">
              Audnix
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => {
              const isActive = activeItem === item.label;

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => closeMenu(item.label)}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isActive
                        ? "bg-sky-50 text-sky-700"
                        : "text-sky-950/65 hover:bg-sky-50/70 hover:text-sky-700"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-3 h-0.5 rounded-full bg-sky-400" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={() => closeMenu("Contact")}
              className="hidden rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:bg-sky-600 hover:shadow-sky-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 sm:inline-flex"
            >
              Let&apos;s talk
            </a>
            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-xl border border-sky-100 bg-sky-50 text-sky-800 transition-colors hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 md:hidden ${
            isMenuOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0">
            <ul className="rounded-xl border border-sky-100 bg-sky-50/60 p-2">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => closeMenu(item.label)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      activeItem === item.label
                        ? "bg-white text-sky-700 shadow-sm"
                        : "text-sky-950/70 hover:bg-white/70 hover:text-sky-700"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-sky-100 pt-2 sm:hidden">
                <a
                  href="#contact"
                  onClick={() => closeMenu("Contact")}
                  className="block rounded-lg bg-sky-500 px-3 py-2.5 text-center text-sm font-bold text-white"
                >
                  Let&apos;s talk
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}