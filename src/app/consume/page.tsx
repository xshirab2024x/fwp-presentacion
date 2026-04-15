"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const easeOut = [0, 0, 0.58, 1] as const;
const easeInOut = [0.42, 0, 0.58, 1] as const;

const group1 = [
  { src: "/images/consume/slide-1.png", alt: "Dosis Diaria", href: "/consume/dosis-diaria" },
  { src: "/images/consume/slide-2.png", alt: "Potencia y Energia", href: "/consume/potencia-energia" },
  { src: "/images/consume/slide-3.png", alt: "Bienestar Integral", href: "/consume/bienestar-integral" },
  { src: "/images/consume/slide-4.png", alt: "Ligereza que Fluye", href: "/consume/ligereza" },
];

const group2 = [
  { src: "/images/consume/slide-5.png", alt: "Reduce y Activa", href: "/consume/reduce-activa" },
  { src: "/images/consume/slide-6.png", alt: "Despierta tus Sentidos", href: "/consume/despierta-sentidos" },
  { src: "/images/consume/slide-7.png", alt: "Sleep Made", href: "/consume/sleep-made" },
  { src: "/images/consume/slide-8.png", alt: "Proximo Lanzamiento", href: "/consume/proximo" },
];

export default function ConsumePage() {
  const [currentGroup, setCurrentGroup] = useState(0);
  const [direction, setDirection] = useState(1);
  const groups = [group1, group2];

  const goTo = (next: number) => {
    setDirection(next > currentGroup ? 1 : -1);
    setCurrentGroup(next);
  };

  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Image src="/images/consume/bg.png" alt="BG" fill className="object-cover pointer-events-none" priority />
      <Navbar activeItem="Consume" />

      <div className="absolute top-[25%] md:top-[28%] left-1/2 -translate-x-1/2 w-[95vw] max-w-[1650px]">
        <h1 className="font-poppins font-bold text-3xl md:text-[96px] leading-tight md:leading-[94px] text-black max-w-[746px]">
          TRANSFORMA TU BIENESTAR
        </h1>
        <p className="font-poppins text-lg md:text-[30px] leading-snug md:leading-[38px] text-black max-w-[619px] mt-4 md:mt-8">
          Consume los productos que te daran<br />una vida plena.
        </p>
      </div>

      <div className="absolute bottom-6 md:bottom-[80px] left-1/2 -translate-x-1/2 w-[95vw] max-w-[1650px]">
        <div className="flex justify-end gap-2 mb-4">
          <button onClick={() => goTo(Math.max(0, currentGroup - 1))} disabled={currentGroup === 0} className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer ${currentGroup === 0 ? "opacity-30" : "hover:bg-black/10"}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button onClick={() => goTo(Math.min(groups.length - 1, currentGroup + 1))} disabled={currentGroup === groups.length - 1} className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer ${currentGroup === groups.length - 1 ? "opacity-30" : "hover:bg-black/10"}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>

        <div className="relative overflow-visible">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGroup}
              initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="flex gap-3 md:gap-[43px] overflow-visible"
            >
              {groups[currentGroup].map((slide, i) => (
                <Link
                  key={slide.alt}
                  href={slide.href}
                  className="block w-1/4 min-w-[180px] aspect-video rounded-[20px] border border-[#a9a9af] overflow-hidden relative hover:-translate-y-4 transition-transform duration-300"
                >
                  <Image src={slide.src} alt={slide.alt} fill className="object-cover" />
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
