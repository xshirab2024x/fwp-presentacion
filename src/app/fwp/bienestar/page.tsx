"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const easeOut = [0, 0, 0.58, 1] as const;

export default function Card2Page() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Image src="/images/card2/bg.png" alt="Wellbeing BG" fill className="object-cover pointer-events-none" priority />

      <ContentHeader prevHref="/fwp/premios" nextHref="/fwp/noticias" />

      {/* Título */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
        className="absolute" style={{ top: "28%", left: "6.1%", width: "26.5%" }}
      >
        <h1 className="font-poppins font-bold text-[1.88vw] leading-tight text-black">
          INDUSTRIA DE WELLBEING / BIENESTAR
        </h1>
      </motion.div>

      {/* Descripción */}
      <motion.p
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 0.25 }}
        className="absolute font-poppins font-light text-[1.46vw] leading-[1.43] text-black"
        style={{ top: "40%", left: "6.1%", width: "26.5%" }}
      >
        La industria del bienestar, que incluye salud mental, laboral, alimentación y cuidado personal, ha crecido rápidamente desde 2021, alcanzando un valor superior a 6,2 billones de dólares en 2023. Se espera que crezca un 8,6% anual hasta 2027.
      </motion.p>

      {/* Diagrama circular - responsive, centrado vertical */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 0.3 }}
        className="absolute top-1/2 -translate-y-1/2"
        style={{ right: "12%", width: "30vw", height: "30vw" }}
      >
        <Image src="/images/card2/wellbeing-chart.png" alt="Wellbeing Chart" fill className="object-contain" />
        {/* WELLBEING center */}
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-poppins font-bold text-[1.88vw] text-black">WELLBEING</p>
        {/* Labels */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.5 }}
          className="absolute font-poppins font-light text-[1.46vw] text-black text-center -translate-x-1/2"
          style={{ top: "-12%", left: "50%" }}>NUTRICIONAL</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.6 }}
          className="absolute font-poppins font-light text-[1.46vw] text-black"
          style={{ top: "46%", left: "108%" }}>FÍSICA</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.7 }}
          className="absolute font-poppins font-light text-[1.46vw] text-black text-right"
          style={{ top: "46%", right: "108%" }}>EMOCIONAL</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.8 }}
          className="absolute font-poppins font-light text-[1.46vw] text-black text-center -translate-x-1/2"
          style={{ bottom: "-12%", left: "50%" }}>MENTAL</motion.p>
      </motion.div>
    </main>
  );
}
