"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import SlideMenu from "@/components/SlideMenu";

// Phases: 0=idle, 1=exit(600ms), 2=transition(300ms), 3=navigate
type Phase = 0 | 1 | 2 | 3;

const easeOut = [0, 0, 0.58, 1] as const;

export default function Home() {
  const [phase, setPhase] = useState<Phase>(0);
  const [targetHref, setTargetHref] = useState("/");
  const router = useRouter();

  const handleCardClick = (href: string) => {
    if (phase !== 0) return;
    setTargetHref(href);

    // Phase 1: Smart animate exit (600ms ease out)
    setPhase(1);

    // Phase 2: After 1ms delay, intermediate transition (300ms)
    setTimeout(() => setPhase(2), 600);

    // Phase 3: After 300ms delay, navigate (600ms ease out for content entry)
    setTimeout(() => {
      router.push(href);
    }, 600 + 300 + 300);
  };

  const isExiting = phase >= 1;
  const isPhase2 = phase >= 2;

  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <Image
        src="/images/hero-bg.png"
        alt="FWP Background"
        fill
        className="object-cover pointer-events-none"
        priority
      />

      {/* Navbar - sube y desaparece en phase 1 */}
      <motion.div
        animate={isExiting ? { opacity: 0, y: -50 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut }}
      >
        <Navbar />
      </motion.div>

      {/* Logo texto - sube y desaparece en phase 1 */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={
          isExiting
            ? { opacity: 0, y: -100 }
            : { opacity: 1, x: 0 }
        }
        transition={{ duration: 0.6, ease: easeOut, delay: isExiting ? 0 : 0.2 }}
        className="absolute top-[25%] md:top-[32%] left-6 md:left-[138px] w-[180px] md:w-[279px] h-[58px] md:h-[89px]"
      >
        <img
          src="/images/logo-text.svg"
          alt="FWP"
          className="object-contain w-full h-full"
        />
      </motion.div>

      {/* Subtítulo - sube y desaparece en phase 1 */}
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        animate={
          isExiting
            ? { opacity: 0, y: -80 }
            : { opacity: 1, x: 0 }
        }
        transition={{ duration: 0.6, ease: easeOut, delay: isExiting ? 0.05 : 0.4 }}
        className="absolute top-[33%] md:top-[42%] left-6 md:left-[133px] font-poppins text-lg md:text-[30px] text-black"
      >
        Bienestar - Innovación - Inspiración
      </motion.p>

      {/* Slide Menu */}
      <SlideMenu onCardClick={handleCardClick} isExiting={isExiting} />
    </main>
  );
}
