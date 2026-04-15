"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const certificaciones = [
  { src: "/images/premios/iso37001.png", alt: "ISO 37001", w: 112, h: 130 },
  { src: "/images/premios/haccp.png", alt: "HACCP", w: 109, h: 138 },
  { src: "/images/premios/fda.png", alt: "FDA", w: 146, h: 156 },
  { src: "/images/premios/nongmo.png", alt: "NON GMO", w: 120, h: 138 },
  { src: "/images/premios/bpm.png", alt: "BPM", w: 120, h: 138 },
  { src: "/images/premios/doctors.png", alt: "DOCTORS", w: 120, h: 138 },
  { src: "/images/premios/quality.png", alt: "QUALITY", w: 120, h: 138 },
  { src: "/images/premios/adex.png", alt: "ADEX", w: 133, h: 138 },
];

const alianzasPremiosTop = [
  { src: "/images/premios/cert1.png", alt: "Certificado 1", w: 81, h: 169 },
  { src: "/images/premios/cert2.png", alt: "Certificado 2", w: 81, h: 169 },
  { src: "/images/premios/hermes.png", alt: "Hermes", w: 81, h: 169 },
  { src: "/images/premios/hermes1.png", alt: "Hermes 1", w: 81, h: 169 },
  { src: "/images/premios/premio1.png", alt: "Premio 1", w: 81, h: 169 },
  { src: "/images/premios/premio2.png", alt: "Premio 2", w: 81, h: 169 },
];

const premiosBottom = [
  { src: "/images/premios/trofeo1.png", alt: "Trofeo 1", w: 105, h: 169 },
  { src: "/images/premios/trofeo1.png", alt: "Trofeo 1b", w: 105, h: 169 },
  { src: "/images/premios/trofeo1.png", alt: "Trofeo 1c", w: 105, h: 169 },
  { src: "/images/premios/trofeo2.png", alt: "Trofeo 2", w: 81, h: 169 },
  { src: "/images/premios/trofeo3.png", alt: "Trofeo 3", w: 81, h: 169 },
  { src: "/images/premios/trofeo4.png", alt: "Trofeo 4", w: 81, h: 169 },
  { src: "/images/premios/noble.png", alt: "Noble", w: 81, h: 169 },
  { src: "/images/premios/noble.png", alt: "Noble 2", w: 81, h: 169 },
  { src: "/images/premios/premio3.png", alt: "Premio 3", w: 81, h: 169 },
  { src: "/images/premios/premio4.png", alt: "Premio 4", w: 81, h: 169 },
  { src: "/images/premios/premio5.png", alt: "Premio 5", w: 64, h: 169 },
  { src: "/images/premios/hermes2.png", alt: "Hermes 2", w: 112, h: 169 },
  { src: "/images/premios/trofeo5.png", alt: "Trofeo 5", w: 81, h: 169 },
  { src: "/images/premios/trofeo5.png", alt: "Trofeo 5b", w: 81, h: 169 },
  { src: "/images/premios/trofeo5.png", alt: "Trofeo 5c", w: 81, h: 169 },
  { src: "/images/premios/trofeo6.png", alt: "Trofeo 6", w: 81, h: 169 },
];

function Placa({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="relative border border-[#aeafb2] h-9 overflow-hidden px-4 flex-shrink-0"
    >
      <div className="absolute inset-0 bg-[#dddddf] blur-md" />
      <p className="relative font-poppins font-semibold text-lg md:text-2xl text-black text-center leading-9 whitespace-nowrap">
        {label}
      </p>
    </motion.div>
  );
}

export default function PremiosPage() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <Image
        src="/images/premios/bg.png"
        alt="Premios Background"
        fill
        className="object-cover pointer-events-none"
        priority
      />

      {/* Header con navegación */}
      <ContentHeader nextHref="/fwp/bienestar" />

      {/* Título */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="absolute top-[8%] md:top-[10%] left-1/2 -translate-x-1/2 w-[90vw] max-w-[955px] text-center"
      >
        <p className="font-poppins text-lg md:text-[28px] leading-snug md:leading-[33px] text-black">
          <span className="font-bold">La calidad de nuestros productos nos ha llevado a alcanzar logros</span>
          <span className="font-light"> sin precedentes, entre ellos certificados, premios y alianzas.</span>
        </p>
      </motion.div>

      {/* === ESTANTE SUPERIOR: Certificaciones + Alianzas + Premios === */}
      <div className="absolute top-[22%] md:top-[26%] left-1/2 -translate-x-1/2 w-[95vw] max-w-[1920px]">
        {/* Certificaciones row */}
        <div className="flex items-end justify-center gap-2 md:gap-3 flex-wrap px-4">
          {certificaciones.map((cert, i) => (
            <motion.div
              key={cert.alt}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
              className="relative w-[60px] md:w-[100px] h-[80px] md:h-[140px] flex-shrink-0"
            >
              <Image src={cert.src} alt={cert.alt} fill className="object-contain" />
            </motion.div>
          ))}
          {/* Alianzas/Premios en la misma fila */}
          {alianzasPremiosTop.map((item, i) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.06 }}
              className="relative w-[40px] md:w-[70px] h-[80px] md:h-[150px] flex-shrink-0"
            >
              <Image src={item.src} alt={item.alt} fill className="object-contain" />
            </motion.div>
          ))}
        </div>

        {/* Estante 1 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative w-full h-[40px] md:h-[80px] mt-[-5px]"
        >
          <Image src="/images/premios/estante1.png" alt="Estante" fill className="object-contain" />
        </motion.div>

        {/* Placas */}
        <div className="flex justify-center gap-4 md:gap-20 mt-2 flex-wrap">
          <Placa label="CERTIFICACIONES" delay={0.7} />
          <Placa label="ALIANZA" delay={0.8} />
          <Placa label="PREMIOS" delay={0.9} />
        </div>
      </div>

      {/* === ESTANTE INFERIOR: Premios === */}
      <div className="absolute top-[58%] md:top-[58%] left-1/2 -translate-x-1/2 w-[95vw] max-w-[1767px]">
        {/* Premios row */}
        <div className="flex items-end justify-center gap-1 md:gap-2 flex-wrap px-2">
          {premiosBottom.map((item, i) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.04 }}
              className="relative w-[35px] md:w-[65px] h-[70px] md:h-[150px] flex-shrink-0"
            >
              <Image src={item.src} alt={item.alt} fill className="object-contain" />
            </motion.div>
          ))}
        </div>

        {/* Estante 2 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative w-full h-[40px] md:h-[80px] mt-[-5px]"
        >
          <Image src="/images/premios/estante2.png" alt="Estante 2" fill className="object-contain" />
        </motion.div>

        {/* Placa Premios */}
        <div className="flex justify-center mt-2">
          <Placa label="PREMIOS" delay={1.0} />
        </div>
      </div>
    </main>
  );
}
