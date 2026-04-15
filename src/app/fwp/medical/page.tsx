"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const easeOut = [0, 0, 0.58, 1] as const;

const doctors = [
  {
    img: "/images/card4/doctor3.png",
    name: "DR. ÁLVARO MELGAR",
    desc: "Médico cirujano con más de 10 años de experiencia, especialista en Medicina de Antienvejecimiento, Nutrición y Medicina Estética.",
  },
  {
    img: "/images/card4/doctor2.png",
    name: "DRA. CHIARETTA BOZA",
    desc: "Médica cirujano con más de 10 años de experiencia, especialista en Medicina de Antienvejecimiento, Longevidad y Medicina Estética.",
  },
  {
    img: "/images/card4/doctor1.png",
    name: "DR. FERNANDO TENORIO",
    desc: "Médico especialista en Medicina Nutricional con más de 10 años de experiencia, promoviendo la concientización y tratamientos para un envejecimiento saludable.",
  },
];

export default function Card4Page() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Image src="/images/card4/bg.png" alt="Medical BG" fill className="object-cover pointer-events-none" priority />

      <ContentHeader prevHref="/fwp/noticias" />

      {/* Logo Medical Advisor */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
        className="absolute top-[9%] left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <img src="/images/card4/logo1.svg" alt="Medical Logo" style={{ width: "7vw", height: "auto" }} />
        <img src="/images/card4/logo2.svg" alt="Medical Advisors" style={{ width: "16vw", height: "auto", marginTop: "0.3vw" }} />
      </motion.div>

      {/* Doctor cards */}
      <div className="absolute top-[28%] md:top-[25%] left-1/2 -translate-x-1/2 flex gap-3 md:gap-[30px] w-[95vw] max-w-[1500px] justify-center flex-wrap md:flex-nowrap px-4">
        {doctors.map((doc, i) => (
          <motion.div
            key={doc.name}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOut, delay: 0.2 + i * 0.12 }}
            whileHover={{ scale: 1 }}
            className="w-[80vw] md:w-[25vw] max-w-[479px] bg-white rounded-xl shadow-[0px_9px_16px_-8px_rgba(0,0,0,0.25)] overflow-hidden cursor-pointer flex-shrink-0 group"
          >
            {/* Photo */}
            <div className="relative w-[calc(100%-16px)] md:w-[calc(100%-36px)] mx-2 md:mx-[18px] mt-2 md:mt-[18px] aspect-square rounded-xl overflow-hidden">
              <Image src={doc.img} alt={doc.name} fill className="object-cover rounded-xl transition-transform duration-300 ease-out group-hover:scale-110" />
            </div>
            {/* Info */}
            <div className="text-center px-3 md:px-6 py-2 md:py-4">
              <p className="font-poppins font-semibold text-sm md:text-xl lg:text-2xl text-black">
                {doc.name}
              </p>
              <p className="font-poppins text-xs md:text-sm lg:text-base text-[#a1a1a2] mt-1 md:mt-2 leading-snug">
                {doc.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
