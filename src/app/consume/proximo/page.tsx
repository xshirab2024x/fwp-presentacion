"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const paises = [
  { name: "México", img: "mapa-mexico.png", x: "32%", y: "35%", w: "15%", h: "14%", lx: "22%", ly: "40%" },
  { name: "Guatemala", img: "mapa-guatemala.png", x: "39%", y: "47%", w: "6%", h: "6%", lx: "14%", ly: "47%" },
  { name: "El Salvador", img: "mapa-elsalvador.png", x: "46%", y: "53%", w: "5%", h: "4%", lx: "26%", ly: "53%" },
  { name: "Costa Rica", img: "mapa-costarica.png", x: "50%", y: "54%", w: "5%", h: "4%", lx: "58%", ly: "53%" },
  { name: "Panamá", img: "mapa-panama.png", x: "52%", y: "57%", w: "6%", h: "4%", lx: "34%", ly: "58%" },
  { name: "Colombia", img: "mapa-colombia.png", x: "57%", y: "56%", w: "7%", h: "7%", lx: "64%", ly: "57%" },
  { name: "Ecuador", img: "mapa-ecuador.png", x: "52%", y: "63%", w: "5%", h: "5%", lx: "32%", ly: "64%" },
  { name: "Perú", img: "mapa-peru.png", x: "53%", y: "68%", w: "6%", h: "6%", lx: "36%", ly: "70%" },
  { name: "Bolivia", img: "mapa-bolivia.png", x: "60%", y: "71%", w: "6%", h: "6%", lx: "62%", ly: "74%" },
  { name: "Chile", img: "mapa-chile.png", x: "55%", y: "78%", w: "6%", h: "6%", lx: "38%", ly: "79%" },
  { name: "Argentina", img: "mapa-argentina.png", x: "60%", y: "82%", w: "6%", h: "6%", lx: "56%", ly: "84%" },
  { name: "Rep. Dominicana", img: "mapa-dominicana.png", x: "56%", y: "42%", w: "10%", h: "9%", lx: "60%", ly: "43%" },
  { name: "Brasil", img: "mapa-default.png", x: "68%", y: "62%", w: "8%", h: "8%", lx: "74%", ly: "62%" },
];

export default function ProximoPage() {
  const [phase, setPhase] = useState(0);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (phase === 0) {
    return (
      <main className="relative w-full h-screen overflow-hidden">
        <Image src="/images/consume/bg.png" alt="BG" fill className="object-cover" />
      </main>
    );
  }
  if (phase === 1) return <main className="w-full h-screen bg-[#f2f2f4]" />;

  // Phase 2: Content
  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4] flex">
      <ContentHeader prevHref="/consume/sleep-made" />

      {/* LEFT SIDE: Próximos Lanzamientos */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0, 0, 0.58, 1] }}
        className="w-1/2 h-full bg-white relative overflow-hidden"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-poppins font-bold text-[2.5vw] text-[#585856] text-center leading-tight"
          style={{ marginTop: "5.2%", padding: "0 15%" }}
        >
          PRÓXIMOS<br />LANZAMIENTOS
        </motion.h2>

        {/* ALL NEW badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
          style={{ top: "23.8%" }}
        >
          <p className="font-poppins text-[1.1vw] text-[#585856] tracking-[0.75em] text-center">ALL NEW</p>
          <img src="/images/consume/proximo/allnew-badge.svg" alt="" style={{ width: "8.8vw", height: "auto", marginTop: "0.5vw" }} />
        </motion.div>

        {/* Producto principal - centered */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute left-1/2 -translate-x-1/2"
          style={{ top: "21.9%", width: "49.8%", aspectRatio: "1/1" }}
        >
          <Image src="/images/consume/proximo/producto-nuevo.png" alt="Nuevo Producto" fill className="object-contain" />
        </motion.div>

        {/* Doypack izquierdo - overlapping */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="absolute"
          style={{ left: "5%", top: "51%", width: "49.8%", aspectRatio: "1/1" }}
        >
          <Image src="/images/consume/proximo/doypack1.png" alt="Doypack" fill className="object-contain" />
        </motion.div>

        {/* Doypack derecho - overlapping */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="absolute"
          style={{ left: "45.2%", top: "51%", width: "49.8%", aspectRatio: "1/1" }}
        >
          <Image src="/images/consume/proximo/doypack1.png" alt="Doypack 2" fill className="object-contain" />
        </motion.div>

        {/* Logo Alimento en Polvo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="absolute"
          style={{ left: "24.2%", top: "72.8%", width: "11.4%" }}
        >
          <img src="/images/consume/proximo/logo-alimento.svg" alt="Alimento en Polvo" className="w-full h-auto" />
        </motion.div>

        {/* Logo Moringa */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.8 }}
          className="absolute"
          style={{ left: "65.3%", top: "74.5%", width: "9.6%" }}
        >
          <img src="/images/consume/proximo/logo-moringa.svg" alt="Moringa" className="w-full h-auto" />
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE: Expansión + Mapa */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0, 0, 0.58, 1], delay: 0.2 }}
        className="w-1/2 h-full relative"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="font-poppins font-bold text-[2.5vw] text-[#585856] text-center"
          style={{ marginTop: "5.2%" }}
        >
          EXPANSIÓN
        </motion.h2>

        {/* Mapa con hover - swap de imágenes */}
        <div className="absolute" style={{ left: "5%", top: "15%", width: "90%", height: "70%" }}>
          <div className="relative w-full h-full">
            {/* Default map */}
            <Image
              src={`/images/consume/proximo/${hoveredCountry ? paises.find(p => p.name === hoveredCountry)?.img || "mapa-default.png" : "mapa-default.png"}`}
              alt="Mapa de expansión"
              fill
              className="object-contain transition-opacity duration-200"
            />
            {/* Invisible hover areas on flags */}
            {paises.map((p) => (
              <div
                key={p.name}
                className="absolute cursor-pointer"
                style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
                onMouseEnter={() => setHoveredCountry(p.name)}
                onMouseLeave={() => setHoveredCountry(null)}
              />
            ))}
          </div>
        </div>

        {/* WORLD BEAUTY / COMING SOON */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2 + paises.length * 0.4 }}
          className="absolute flex flex-col items-center"
          style={{ right: "8%", bottom: "12%" }}
        >
          <p className="font-poppins font-bold text-[0.83vw] text-black">WORLD BEAUTY</p>
          <p className="font-poppins text-[0.62vw] text-black">COMING SOON</p>
        </motion.div>
      </motion.div>
    </main>
  );
}
