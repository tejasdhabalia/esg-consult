"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { pillars } from "@/lib/service-pillars";

/**
 * Header navigation. 13 December 2026, agreed with Tejas: two menus instead
 * of one long Services list.
 *
 * - Services: every live service line, grouped under its area (read from
 *   src/lib/service-pillars.ts, so new lines appear here automatically).
 * - How we work: the engagement pages that apply across the technology
 *   lines, plus Moves we plan (/migrations).
 */
const HOW_WE_WORK = [
  { label: "Moves we plan", href: "/migrations", note: "Off Tally, between CRMs, stalled projects" },
  { label: "Systems selection", href: "/services/systems-selection", note: "Choosing the platform" },
  { label: "Implementation oversight", href: "/services/implementation-oversight", note: "On your side while it is built" },
  { label: "Forward deployed engineer", href: "/services/forward-deployed-engineer", note: "Making the AI plan land" },
];

type MenuKey = "services" | "how" | null;

const menuLinkClass = "block rounded-lg px-3 py-2 font-medium text-slate-900 hover:bg-slate-50";
const groupHeadingClass = "px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-widest text-slate-400";

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMobileMenu() {
    setMobileOpen(false);
    setMobileSection(null);
  }

  const toggle = (key: MenuKey) => setOpenMenu((current) => (current === key ? null : key));
  const close = () => setOpenMenu(null);

  /** Service lines grouped by area. Areas with no live line are left out. */
  const serviceGroups = pillars
    .filter((p) => p.live)
    .map((p) => ({ label: p.label, route: p.route, lines: p.lines.filter((l) => l.live) }))
    .filter((p) => p.lines.length > 0);

  const servicesPanel = (onClick: () => void, mobile = false) => (
    <div className={mobile ? "space-y-3" : "grid grid-cols-2 gap-x-6 gap-y-4"}>
      {serviceGroups.map((group) => (
        <div key={group.route}>
          <Link href={group.route} className={`${groupHeadingClass} block hover:text-indigo-700`} onClick={onClick}>
            {group.label}
          </Link>
          {group.lines.map((line) => (
            <Link key={line.route} href={line.route} className={menuLinkClass} onClick={onClick}>
              {line.label}
            </Link>
          ))}
        </div>
      ))}
      <div className={mobile ? "border-t border-slate-200 pt-2" : "col-span-2 border-t border-slate-100 pt-2"}>
        <Link href="/services" className="block rounded-lg px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-slate-50" onClick={onClick}>
          All services →
        </Link>
      </div>
    </div>
  );

  const howPanel = (onClick: () => void) => (
    <div className="grid gap-1">
      {HOW_WE_WORK.map((item) => (
        <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 hover:bg-slate-50" onClick={onClick}>
          <span className="block font-medium text-slate-900">{item.label}</span>
          <span className="block text-xs text-slate-500">{item.note}</span>
        </Link>
      ))}
    </div>
  );

  const menuButton = (key: Exclude<MenuKey, null>, label: string) => (
    <button
      type="button"
      className={`flex items-center gap-1 hover:text-slate-900 ${openMenu === key ? "text-slate-900" : ""}`}
      onClick={() => toggle(key)}
      aria-haspopup="true"
      aria-expanded={openMenu === key}
    >
      {label} <span className="text-slate-400">▾</span>
    </button>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 xl:gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/brand/DSConsulting-mark.png"
            alt="DS Consulting logo"
            width={34}
            height={34}
            priority
          />

          <span className="whitespace-nowrap text-xl font-semibold text-slate-900">
            DS Consulting
          </span>

          {/* Tagline pill removed from the header 13 December 2026: with the
              How we work menu it pushed the Book button off screen at laptop
              widths. The tagline stays in page heroes, the footer and the
              mobile menu. */}
        </Link>

        <nav className="hidden items-center gap-4 text-sm whitespace-nowrap text-slate-700 lg:flex xl:gap-6">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>

          <div className="flex items-center gap-4 xl:gap-6" ref={navRef}>
            <div className="relative">
              {menuButton("services", "Services")}
              {openMenu === "services" && (
                <div className="absolute left-0 top-full mt-3 w-[580px] max-w-[calc(100vw-2rem)] whitespace-normal rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
                  {servicesPanel(close)}
                </div>
              )}
            </div>

            <div className="relative">
              {menuButton("how", "How we work")}
              {openMenu === "how" && (
                <div className="absolute left-0 top-full mt-3 w-[320px] max-w-[calc(100vw-2rem)] whitespace-normal rounded-2xl border border-slate-200 bg-white p-3 shadow-lg">
                  {howPanel(close)}
                </div>
              )}
            </div>
          </div>

          {/* Industries hidden from navigation until more than two pages exist.
              The pages stay live at /industries. Uncomment to restore. */}
          {/*
          <Link href="/industries" className="hover:text-slate-900">
            Industries
          </Link>
          */}
          <Link href="/regulatory-hub" className="hover:text-slate-900">
            Regulatory hub
          </Link>
          <Link href="/insights" className="hover:text-slate-900">
            Insights
          </Link>
          <Link href="/about" className="hover:text-slate-900">
            About
          </Link>
          <Link href="/contact" className="hover:text-slate-900">
            Contact
          </Link>
        </nav>

        <Link
          href="/contact"
          className="hidden shrink-0 whitespace-nowrap rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 lg:inline-flex"
        >
          {site.headerCta.label}
        </Link>

        <button
          type="button"
          className="shrink-0 rounded-lg border px-3 py-2 text-sm lg:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
        >
          Menu
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 text-sm">
            <div className="text-xs font-semibold text-slate-700">
              <span className="font-bold text-indigo-700">{site.taglinePrimary}</span>{" "}
              <span className="font-bold">{site.taglineSecondary}</span>
            </div>

            <Link href="/" onClick={closeMobileMenu}>
              Home
            </Link>

            {([
              ["services", "Services"],
              ["how", "How we work"],
            ] as const).map(([key, label]) => (
              <div key={key} className="rounded-xl border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-slate-900"
                  onClick={() => setMobileSection((value) => (value === key ? null : key))}
                  aria-expanded={mobileSection === key}
                >
                  <span>{label}</span>
                  <span className="text-slate-400">{mobileSection === key ? "▴" : "▾"}</span>
                </button>
                {mobileSection === key && (
                  <div className="border-t border-slate-200 bg-white px-2 py-3">
                    {key === "services" ? servicesPanel(closeMobileMenu, true) : howPanel(closeMobileMenu)}
                  </div>
                )}
              </div>
            ))}

            {/* Industries hidden from navigation. Uncomment to restore. */}
            {/*
            <Link href="/industries" onClick={closeMobileMenu}>
              Industries
            </Link>
            */}
            <Link href="/regulatory-hub" onClick={closeMobileMenu}>
              Regulatory hub
            </Link>
            <Link href="/insights" onClick={closeMobileMenu}>
              Insights
            </Link>
            <Link href="/about" onClick={closeMobileMenu}>
              About
            </Link>
            <Link href="/contact" onClick={closeMobileMenu}>
              Contact
            </Link>

            <Link
              href="/contact"
              className="mt-2 inline-flex justify-center rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
              onClick={closeMobileMenu}
            >
              {site.headerCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
