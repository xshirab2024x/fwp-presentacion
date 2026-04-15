"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import ContentHeader from "@/components/ContentHeader";

const easeOut = [0, 0, 0.58, 1] as const;

export default function Experiencia360Page() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (phase === 1) {
      const t = setTimeout(() => setPhase(2), 300);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Phase 0 & 1: Landing BG */}
      {phase <= 1 && (
        <>
          <Image src="/images/experiencia360/bg.png" alt="BG" fill className="object-cover pointer-events-none" priority />
          {phase === 0 && <Navbar activeItem="Experiencia 360°" />}

          <motion.div
            animate={phase === 1 ? { opacity: 0, y: -50 } : { opacity: 1, y: 0 }}
            initial={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="absolute" style={{ top: "30%", left: "6.9%", width: "50.4%" }}
          >
            <p className="font-poppins text-[5vw] leading-[0.98] text-black">IMPULSA TU ÉXITO,</p>
            <p className="font-poppins font-bold text-[5vw] leading-[0.98] text-black">EXPERIENCIA 360</p>
          </motion.div>

          {phase === 0 && (
            <div className="absolute bottom-6 md:bottom-[110px] left-1/2 -translate-x-1/2 w-[95vw] max-w-[1649px]">
              <motion.button
                onClick={() => setPhase(1)}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                whileHover={{ y: -15, transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] } }}
                className="block w-1/4 aspect-video rounded-[20px] border border-[#a9a9af] overflow-hidden relative cursor-pointer"
              >
                <Image src="/images/experiencia360/card-thumb.png" alt="NON STOP 90" fill className="object-cover" />
              </motion.button>
            </div>
          )}
        </>
      )}

      {/* Phase 2: NON STOP 90 detail */}
      {phase === 2 && (
        <>
          <Image src="/images/experiencia360/nonstop-bg.png" alt="NON STOP 90 BG" fill className="object-cover pointer-events-none" />
          <ContentHeader />

          <motion.div
            initial={{ opacity: 0, y: -80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
            className="absolute"
            style={{ left: "50.5%", top: "9.9%", width: "19.3%", aspectRatio: "370/236" }}
          >
            <img src="/images/experiencia360/nonstop-logo.svg" alt="NON STOP 90" className="w-full h-full object-contain" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.5 }}
            className="absolute" style={{ left: "50.5%", top: "32%", width: "30%" }}
          >
            <p className="font-poppins text-[2.08vw] leading-[1.25] text-black">Acompañamiento</p>
            <p className="font-poppins font-bold text-[2.08vw] leading-[1.25] text-black">x21, x45 y x90</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.7 }}
            className="absolute" style={{ left: "50.5%", top: "48%", width: "40%" }}
          >
            <ul className="font-poppins text-[1.67vw] leading-[1.25] text-black list-disc pl-[2.5vw]">
              <li>Reuniones virtuales de seguimiento.</li>
              <li>Planes nutricionales.</li>
              <li>Premios y reconocimientos.</li>
            </ul>
            <p className="font-poppins font-bold text-[1.67vw] leading-[1.25] text-black mt-[1.5vh]">
              Forma parte del grupo VIP #NonStop90
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 1 }}
            className="absolute flex items-center rounded-[23px] border-3 border-white"
            style={{ left: "50.5%", top: "73.6%", width: "13.3%", height: "11.2%", background: "linear-gradient(0deg, #d8d8d8 0.7%, #f2f2f4 99.5%)", gap: "1vw", padding: "0 1.5vw" }}
          >
            <img src="/images/experiencia360/web-icon.svg" alt="" style={{ width: "4.5vw", height: "auto" }} />
            <p className="font-poppins font-light text-[1.25vw] text-[#585856] tracking-[0.15em]">WEB</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 1.2 }}
            className="absolute flex flex-col items-center justify-center rounded-[23px] border-3 border-white"
            style={{ left: "66.2%", top: "73.6%", width: "19.6%", height: "11.2%", background: "linear-gradient(0deg, #d8d8d8 0.7%, #f2f2f4 99.5%)", padding: "0.5vw 1.5vw" }}
          >
            <p className="font-poppins text-[0.83vw] text-[#585856] tracking-[0.35em]">DISPONIBLE EN</p>
            <img src="/images/experiencia360/academy-logo.svg" alt="Academy" style={{ width: "15vw", height: "auto" }} />
          </motion.div>
        </>
      )}
    </main>
  );
}
