"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  UserPlus,
  Gift,
  Shirt,
  Package,
  Crown,
  Leaf,
  CalendarDays,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const solutionLinks = [
  { label: "New Joiner Kits", href: "/solutions/new-joiner-kits", icon: UserPlus, description: "Thoughtful onboarding kits" },
  { label: "Curated Gift Boxes", href: "/solutions/curated-gift-boxes", icon: Gift, description: "Premium handpicked gifts" },
  { label: "Customised T-Shirts", href: "/solutions/customised-tshirts", icon: Shirt, description: "Branded apparel" },
  { label: "Swag Packs", href: "/solutions/swag-packs", icon: Package, description: "Branded merchandise packs" },
  { label: "Luxury CXO Gifting", href: "/solutions/luxury-cxo-gifting", icon: Crown, description: "For C-suite executives" },
  { label: "Sustainable & Eco-Friendly", href: "/solutions/sustainable-eco-friendly", icon: Leaf, description: "Responsible gifting" },
  { label: "Events & Conference Gifts", href: "/solutions/events-conference-gifts", icon: CalendarDays, description: "Event merchandise" },
  { label: "Special Custom Projects", href: "/solutions/special-custom-projects", icon: Sparkles, description: "Fully bespoke solutions" },
];

const brandLinks = [
  {
    label: "Corporate Gifting",
    href: "/corporate-gifting",
    icon: Gift,
    description: "Premium branded gifts for every occasion",
  },
  {
    label: "Uniforms & Apparel",
    href: "/uniforms",
    icon: Shirt,
    description: "Custom uniforms for teams & enterprises",
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about-us" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [mobileBrandsExpanded, setMobileBrandsExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const brandsDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
      if (brandsDropdownRef.current && !brandsDropdownRef.current.contains(e.target as Node)) {
        setBrandsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={cn(
          "sticky top-0 z-50 bg-background transition-shadow duration-300",
          scrolled ? "shadow-md" : "border-b border-border"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">

            {/* Logo */}
            <Link href="/" aria-label="SDV Group home" className="flex items-center gap-3">
              {/* The two marks sit together as a pair, with the wordmark after
                  them. alt="" on both — they are decorative here, because the
                  wordmark names the brand and the link carries an aria-label.
                  DUVI is hidden below sm so the bar does not crowd on a phone. */}
              <span className="flex items-center gap-2 shrink-0">
                <Image
                  src="/logo.png"
                  alt=""
                  width={36}
                  height={36}
                  priority
                  className="h-9 w-9 shrink-0"
                />
                <Image
                  src="/duvi-logo.png"
                  alt=""
                  width={34}
                  height={34}
                  className="hidden sm:block h-9 w-auto shrink-0"
                />
              </span>

              {/* Hidden below sm along with the DUVI mark, so a narrow phone
                  does not show a rule with a single mark beside it. */}
              <span className="hidden sm:block h-6 w-px bg-border shrink-0" aria-hidden="true" />

              <span className="font-heading font-bold text-primary text-xl leading-none">
                SDV<span className="text-accent">.</span>
                <span className="font-sans font-normal text-text-muted text-sm ml-1.5 hidden sm:inline">
                  Group
                </span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              <Link
                href="/"
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === "/" ? "text-primary bg-surface" : "text-text-primary hover:text-primary hover:bg-surface"
                )}
              >
                Home
              </Link>

              {/* Solutions Mega Dropdown */}
              <div ref={dropdownRef} className="relative">
                <button
                  aria-label="Solutions menu"
                  aria-expanded={solutionsOpen}
                  aria-haspopup="true"
                  onClick={() => setSolutionsOpen((v) => !v)}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    pathname.startsWith("/solutions")
                      ? "text-primary bg-surface"
                      : "text-text-primary hover:text-primary hover:bg-surface"
                  )}
                >
                  Solutions
                  <motion.span
                    animate={{ rotate: solutionsOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    <ChevronDown size={14} aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {solutionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[560px] bg-background border border-border rounded-2xl shadow-xl p-4 grid grid-cols-2 gap-1"
                    >
                      {solutionLinks.map((s) => {
                        const Icon = s.icon;
                        return (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={() => setSolutionsOpen(false)}
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-surface transition-colors group"
                          >
                            <span className="mt-0.5 p-1.5 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                              <Icon size={14} aria-hidden="true" />
                            </span>
                            <div>
                              <p className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                                {s.label}
                              </p>
                              <p className="text-xs text-text-muted">{s.description}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Brands (Corporate Gifting + Uniforms) Dropdown */}
              <div ref={brandsDropdownRef} className="relative">
                <button
                  aria-label="Brands menu"
                  aria-expanded={brandsOpen}
                  aria-haspopup="true"
                  onClick={() => { setBrandsOpen((v) => !v); setSolutionsOpen(false); }}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    pathname.startsWith("/corporate-gifting") || pathname.startsWith("/uniforms")
                      ? "text-primary bg-surface"
                      : "text-text-primary hover:text-primary hover:bg-surface"
                  )}
                >
                  Brands
                  <motion.span
                    animate={{ rotate: brandsOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    <ChevronDown size={14} aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {brandsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-background border border-border rounded-2xl shadow-xl p-3 flex flex-col gap-1"
                    >
                      {brandLinks.map((b) => {
                        const Icon = b.icon;
                        return (
                          <Link
                            key={b.href}
                            href={b.href}
                            onClick={() => setBrandsOpen(false)}
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-surface transition-colors group"
                          >
                            <span className="mt-0.5 p-1.5 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                              <Icon size={14} aria-hidden="true" />
                            </span>
                            <div>
                              <p className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                                {b.label}
                              </p>
                              <p className="text-xs text-text-muted">{b.description}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-primary bg-surface"
                      : "text-text-primary hover:text-primary hover:bg-surface"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/contact-us"
                aria-label="Get a quote from SDV Group"
                className="ml-2 px-5 py-2 bg-accent text-accent-foreground text-sm font-semibold rounded-lg hover:bg-accent/90 transition-colors"
              >
                Book a Call
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-text-primary hover:bg-surface transition-colors"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 right-0 z-50 h-full w-80 bg-background shadow-2xl flex flex-col lg:hidden"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <span className="flex items-center gap-2.5">
                {/* Same lockup as the bar: both marks, then the wordmark. */}
                <span className="flex items-center gap-1.5 shrink-0">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 shrink-0"
                  />
                  <Image
                    src="/duvi-logo.png"
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-auto shrink-0"
                  />
                </span>
                <span className="h-5 w-px bg-border shrink-0" aria-hidden="true" />
                <span className="font-heading font-bold text-primary text-lg">
                  SDV<span className="text-accent">.</span>
                  <span className="font-sans font-normal text-text-muted text-sm ml-1">Group</span>
                </span>
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-text-primary hover:bg-surface transition-colors"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Drawer links */}
            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1" aria-label="Mobile navigation">
              <Link
                href="/"
                className={cn(
                  "block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  pathname === "/" ? "text-primary bg-surface" : "text-text-primary hover:bg-surface"
                )}
              >
                Home
              </Link>

              {/* Solutions accordion */}
              <div>
                <button
                  aria-expanded={mobileExpanded}
                  aria-controls="mobile-solutions"
                  onClick={() => setMobileExpanded((v) => !v)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-text-primary hover:bg-surface transition-colors"
                >
                  Solutions
                  <motion.span
                    animate={{ rotate: mobileExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    <ChevronDown size={14} aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {mobileExpanded && (
                    <motion.div
                      id="mobile-solutions"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 ml-3 space-y-1 border-l border-border pl-3">
                        {solutionLinks.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            className="block px-3 py-2 rounded-lg text-sm text-text-muted hover:text-primary hover:bg-surface transition-colors"
                          >
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Brands accordion */}
              <div>
                <button
                  aria-expanded={mobileBrandsExpanded}
                  onClick={() => setMobileBrandsExpanded((v) => !v)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-text-primary hover:bg-surface transition-colors"
                >
                  Brands
                  <motion.span
                    animate={{ rotate: mobileBrandsExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    <ChevronDown size={14} aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {mobileBrandsExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 ml-3 space-y-1 border-l border-border pl-3">
                        {brandLinks.map((b) => (
                          <Link
                            key={b.href}
                            href={b.href}
                            className="block px-3 py-2 rounded-lg text-sm text-text-muted hover:text-primary hover:bg-surface transition-colors"
                          >
                            {b.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    pathname === link.href ? "text-primary bg-surface" : "text-text-primary hover:bg-surface"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Drawer CTA */}
            <div className="p-4 border-t border-border">
              <Link
                href="/contact-us"
                aria-label="Book a call with SDV Group"
                className="block w-full text-center px-5 py-3 bg-accent text-accent-foreground text-sm font-semibold rounded-xl hover:bg-accent/90 transition-colors"
              >
                Book a Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
