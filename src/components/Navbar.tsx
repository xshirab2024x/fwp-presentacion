"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "FWP", href: "/" },
  { label: "Consume", href: "/consume" },
  { label: "Experiencia 360°", href: "/experiencia360" },
  { label: "Empecemos", href: "#empecemos" },
  { label: "Embajadores", href: "#embajadores" },
];

interface NavbarProps {
  activeItem?: string;
}

export default function Navbar({ activeItem = "FWP" }: NavbarProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 md:gap-5 w-[95vw] max-w-[1840px]"
    >
      <img src="/images/logo-icon.svg" alt="FWP Logo" className="w-7 h-5 md:w-[38px] md:h-[28px]" />
      <div className="flex items-center gap-2 md:gap-5 flex-wrap">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`px-2 md:px-3 py-1 font-montserrat text-sm md:text-xl text-black ${
              link.label === activeItem
                ? "font-extrabold border-b-2 md:border-b-[3px] border-black"
                : "font-normal hover:opacity-70 transition-opacity"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
