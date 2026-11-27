"use client";

import Image from "next/image";
import IcapitalLogo from "@/assets/i-logo.png";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

type HeaderProps = {
  iconColor?: string;
};

const aboutDropdownLinks = [
  { name: "Mission", href: "/about#mission" },
  { name: "Vision", href: "/about#vision" },
  { name: "Core Values", href: "/about#core-values" },
];

const sectorsDropdownLinks = [
  { name: "The i-Capital Institute", href: "/#the-i-capital-institute" },
  {
    name: "iCapital Investment Partners",
    href: "/#icapital-investment-partners",
  },
  {
    name: "Software Development Solutions",
    href: "/#software-development-solutions",
  },
];

const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.97,
    transition: { duration: 0.15, ease: "easeIn" },
  },
};

const dropdownItemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.2, ease: "easeOut" },
  }),
};

const Header = ({ iconColor = "text-white" }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [mobileSectorsOpen, setMobileSectorsOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const sectorsRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
      if (
        sectorsRef.current &&
        !sectorsRef.current.contains(e.target as Node)
      ) {
        setSectorsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Scroll listener — rAF-throttled to avoid layout thrashing
  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = originalOverflow;
    }
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [menuOpen]);

  const mainLinks = [
    {
      name: "Home",
      href: "/",
      hasDropdown: false,
      dropdownKey: "",
    },
    {
      name: "Group Sectors",
      href: "/#sectors",
      hasDropdown: true,
      dropdownKey: "sectors",
    },
    {
      name: "About Us",
      href: "/about",
      hasDropdown: true,
      dropdownKey: "about",
    },
    {
      name: "News and Updates",
      href: "/news",
      hasDropdown: false,
      dropdownKey: "",
    },
    {
      name: "Our Journey",
      href: "/journey",
      hasDropdown: false,
      dropdownKey: "",
    },
    {
      name: "Portfolio",
      href: "/portfolio",
      hasDropdown: false,
      dropdownKey: "",
    },
  ];

  const contactLink = { name: "Contact Us", href: "/#contact" };

  const navVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.08 * i, duration: 0.4, ease: "easeOut" },
    }),
  };

  const pulseAnimation = {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.05, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const mobileNavVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.08 + 0.1, duration: 0.5, ease: "easeOut" },
    }),
    exit: (i: number) => ({
      opacity: 0,
      x: -20,
      transition: { delay: i * 0.03, duration: 0.3 },
    }),
  };

  const overlayVariants = {
    hidden: { opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
    visible: { opacity: 1, transition: { duration: 0.3, ease: "easeInOut" } },
  };

  return (
    <>
      <header
        className={twMerge(
          "fixed left-0 top-0 z-[100] w-full px-4 py-2 transition-[background-color,box-shadow] duration-300 md:px-10",
          scrolled
            ? "border-b border-white/5 bg-[#061C3D] shadow-lg"
            : "bg-transparent",
        )}
      >
        <div className="flex w-full items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Home"
            className="-ml-2 block h-14 w-44 flex-shrink-0 overflow-hidden sm:h-16 sm:w-56 lg:h-[4.5rem] lg:w-64"
          >
            <Image
              src={IcapitalLogo}
              alt="i-Capital Africa Institute"
              width={500}
              height={500}
              sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 256px"
              className={twMerge(
                "h-full w-auto max-w-none origin-left scale-[2.4] object-contain object-left",
                iconColor === "text-black" ? "" : "brightness-0 invert",
              )}
              style={{ width: "auto", height: "100%" }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            className={twMerge(
              "hidden min-w-0 flex-1 items-center justify-center gap-x-4 xl:gap-x-7 2xl:gap-x-10",
              "text-sm font-bold tracking-tight transition-colors duration-300 lg:flex lg:text-[15px]",
              iconColor,
            )}
          >
            {mainLinks.map((link, i) =>
              link.hasDropdown ? (
                // Dropdown nav item (Group Sectors or About Us)
                <motion.div
                  key={link.name}
                  ref={link.dropdownKey === "about" ? aboutRef : sectorsRef}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={navVariants}
                  className="relative flex-shrink-0"
                  onMouseEnter={() =>
                    link.dropdownKey === "about"
                      ? setAboutOpen(true)
                      : setSectorsOpen(true)
                  }
                  onMouseLeave={() =>
                    link.dropdownKey === "about"
                      ? setAboutOpen(false)
                      : setSectorsOpen(false)
                  }
                >
                  {/* Trigger */}
                  <Link
                    href={link.href}
                    className="group relative flex items-center gap-1 whitespace-nowrap px-1 py-1 transition-colors duration-300 hover:text-orange-300 xl:px-2"
                  >
                    {link.name}
                    <svg
                      className={twMerge(
                        "h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200",
                        (link.dropdownKey === "about" ? aboutOpen : sectorsOpen)
                          ? "rotate-180"
                          : "rotate-0",
                      )}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-orange-300 transition-all duration-300 group-hover:w-full" />
                  </Link>

                  {/* Dropdown panel */}
                  <AnimatePresence>
                    {(link.dropdownKey === "about"
                      ? aboutOpen
                      : sectorsOpen) && (
                      <motion.div
                        key={`${link.dropdownKey}-dropdown`}
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute left-0 top-full z-50 w-56 pt-2"
                      >
                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#061C3D] shadow-[0_20px_40px_-8px_rgba(0,0,0,0.4)]">
                          <div className="h-0.5 w-full bg-gradient-to-r from-orange-500 to-orange-400" />
                          <ul className="py-2">
                            {(link.dropdownKey === "about"
                              ? aboutDropdownLinks
                              : sectorsDropdownLinks
                            ).map((item, idx) => (
                              <motion.li
                                key={item.name}
                                custom={idx}
                                variants={dropdownItemVariants}
                                initial="hidden"
                                animate="visible"
                              >
                                <Link
                                  href={item.href}
                                  onClick={() =>
                                    link.dropdownKey === "about"
                                      ? setAboutOpen(false)
                                      : setSectorsOpen(false)
                                  }
                                  className="group flex items-center gap-3 px-5 py-3 text-sm font-semibold text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-orange-300"
                                >
                                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                                  {item.name}
                                </Link>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                // Regular nav link
                <motion.div
                  key={link.name}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={navVariants}
                  className="flex-shrink-0"
                >
                  <Link
                    href={link.href}
                    className="group relative whitespace-nowrap px-1 py-1 transition-colors duration-300 hover:text-orange-300 xl:px-2"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-orange-300 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </motion.div>
              ),
            )}
          </nav>

          {/* Contact button */}
          <div className="hidden flex-shrink-0 items-center justify-end lg:flex">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
            >
              <motion.div
                initial="initial"
                animate="animate"
                variants={pulseAnimation}
              >
                <Link
                  href={contactLink.href}
                  className="ml-4 whitespace-nowrap rounded-full bg-orange-500 px-5 py-3 text-sm font-black uppercase tracking-widest text-white shadow-[0_10px_20px_-5px_rgba(249,115,22,0.4)] transition-all duration-300 hover:scale-105 hover:bg-orange-600 xl:ml-6 xl:px-8"
                >
                  {contactLink.name}
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Burger button */}
          <button
            className="ml-auto rounded-xl p-3 text-white transition-all duration-300 hover:scale-105 hover:bg-white/10 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M4 8h16M4 16h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence mode="wait">
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={overlayRef}
            key="mobile-menu-overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-[999] flex flex-col lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="absolute inset-0 bg-[#020d1a]/80 backdrop-blur-2xl" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#061C3D]/60 via-[#030d1f]/70 to-[#000510]/80" />
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-40 h-72 w-72 rounded-full bg-indigo-900/20 blur-3xl" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#061C3D]/20 blur-3xl" />

            <div className="relative flex h-full flex-col px-6 py-6 md:px-12">
              {/* Header row */}
              <div className="mb-16 flex items-center justify-between">
                <div className="block h-14 w-44 overflow-hidden sm:h-16 sm:w-56">
                  <Image
                    src={IcapitalLogo}
                    alt="i-Capital Africa Institute"
                    width={500}
                    height={500}
                    sizes="224px"
                    className="h-full w-auto max-w-none origin-left scale-[2.4] object-contain object-left brightness-0 invert"
                    style={{ width: "auto", height: "100%" }}
                  />
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:scale-105 hover:border-white/25 hover:bg-white/15"
                  aria-label="Close menu"
                >
                  <svg
                    className="h-7 w-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col space-y-1">
                {mainLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={mobileNavVariants}
                  >
                    {link.hasDropdown ? (
                      <div>
                        <button
                          onClick={() =>
                            link.dropdownKey === "about"
                              ? setMobileAboutOpen((v) => !v)
                              : setMobileSectorsOpen((v) => !v)
                          }
                          className={twMerge(
                            "group flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-4",
                            "text-2xl font-black tracking-tighter text-white/90 md:text-3xl",
                            "border border-transparent hover:border-white/10 hover:bg-white/5 hover:text-orange-400",
                            "transition-all duration-300",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                            {link.name}
                          </span>
                          <svg
                            className={twMerge(
                              "h-5 w-5 flex-shrink-0 text-white/60 transition-transform duration-300",
                              (
                                link.dropdownKey === "about"
                                  ? mobileAboutOpen
                                  : mobileSectorsOpen
                              )
                                ? "rotate-180"
                                : "rotate-0",
                            )}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>

                        <AnimatePresence>
                          {(link.dropdownKey === "about"
                            ? mobileAboutOpen
                            : mobileSectorsOpen) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="ml-6 mt-1 flex flex-col space-y-1 border-l border-white/10 pl-5">
                                {(link.dropdownKey === "about"
                                  ? aboutDropdownLinks
                                  : sectorsDropdownLinks
                                ).map((item) => (
                                  <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => {
                                      setMenuOpen(false);
                                      setMobileAboutOpen(false);
                                      setMobileSectorsOpen(false);
                                    }}
                                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-lg font-semibold text-white/70 transition-all duration-200 hover:bg-white/5 hover:text-orange-300"
                                  >
                                    <span className="h-1 w-1 flex-shrink-0 rounded-full bg-orange-500" />
                                    {item.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={twMerge(
                          "group flex items-center gap-3 rounded-2xl px-4 py-4",
                          "text-2xl font-black tracking-tighter text-white/90 md:text-3xl",
                          "hover:translate-x-2 hover:bg-white/5 hover:text-orange-400",
                          "border border-transparent hover:border-white/10",
                          "transition-all duration-300",
                        )}
                      >
                        <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        {link.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </nav>

              {/* Contact CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.55, duration: 0.5, ease: "easeOut" }}
                className="mt-auto pb-8 md:pb-12"
              >
                <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <Link
                  href={contactLink.href}
                  onClick={() => setMenuOpen(false)}
                  className={twMerge(
                    "block w-full rounded-2xl py-5 text-center",
                    "text-xl font-black uppercase tracking-wide text-white",
                    "bg-gradient-to-r from-orange-500 to-orange-600",
                    "shadow-[0_20px_40px_-10px_rgba(249,115,22,0.35)]",
                    "hover:shadow-[0_20px_50px_-10px_rgba(249,115,22,0.55)]",
                    "hover:scale-[1.02] active:scale-[0.98]",
                    "transition-all duration-300",
                  )}
                >
                  {contactLink.name}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
