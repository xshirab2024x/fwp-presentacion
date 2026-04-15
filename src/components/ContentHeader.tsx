"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface ContentHeaderProps {
  prevHref?: string;
  nextHref?: string;
}

export default function ContentHeader({ prevHref, nextHref }: ContentHeaderProps) {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="absolute top-6 md:top-8 right-6 md:right-10 z-20 flex items-center gap-2"
    >
      <button
        onClick={() => prevHref && router.push(prevHref)}
        disabled={!prevHref}
        className={`w-9 h-9 rounded-full border border-black flex items-center justify-center transition-opacity ${
          !prevHref ? "opacity-20 cursor-not-allowed" : "hover:bg-black/10 cursor-pointer"
        }`}
        aria-label="Anterior"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        onClick={() => nextHref && router.push(nextHref)}
        disabled={!nextHref}
        className={`w-9 h-9 rounded-full border border-black flex items-center justify-center transition-opacity ${
          !nextHref ? "opacity-20 cursor-not-allowed" : "hover:bg-black/10 cursor-pointer"
        }`}
        aria-label="Siguiente"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
      <button
        onClick={() => router.push("/")}
        className="w-9 h-9 rounded-full border border-black flex items-center justify-center hover:bg-black/10 cursor-pointer"
        aria-label="Cerrar"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  );
}
