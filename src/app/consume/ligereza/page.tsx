"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const componentes = [
  { label: "PROBIÓTICOS", icon: "/images/consume/liv/icon-probioticos.svg" },
  { label: "MANZANA VERDE", icon: "/images/consume/liv/icon-manzana.svg" },
  { label: "FIBRA DE BAMBOO", icon: "/images/consume/liv/icon-fibra.svg" },
  { label: "PITAHAYA", icon: "/images/consume/liv/icon-pitahaya.svg" },
  { label: "BAOBAB", icon: "/images/consume/liv/icon-baobab.svg" },
  { label: "LINAZA", icon: "/images/consume/liv/icon-linaza.svg" },
  { label: "CIRUELA", icon: "/images/consume/liv/icon-ciruela.svg" },
  { label: "ALOE VERA", icon: "/images/consume/liv/icon-aloe.svg" },
  { label: "FRUCTOOLIGOSACÁRIDOS (FOS)", icon: "/images/consume/liv/icon-fos.svg" },
];

const beneficios = [
  "Promueve la limpieza interna y detox natural.",
  "Prolonga la saciedad de forma equilibrada.",
  "Mejora la salud de la flora intestinal.",
  "Promueve una alimentación más estable y consciente.",
  "Apoya el control de peso de forma integral.",
];

export default function LigerezaPage() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2400);
    const t4 = setTimeout(() => setPhase(4), 4400);
    const t5 = setTimeout(() => setPhase(5), 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  if (phase === 0) {
    return (
      <main className="relative w-full h-screen overflow-hidden">
        <Image src="/images/consume/bg.png" alt="BG" fill className="object-cover" />
      </main>
    );
  }
  if (phase === 1) {
    return <main className="w-full h-screen bg-[#f2f2f4]" />;
  }

  // Phase 2-3: Portada LIV (slogan + producto flotando)
  if (phase <= 3) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4]">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "93%", aspectRatio: "1/1" }}>
          <img src="/images/consume/liv/slogan.svg" alt="LIGEREZA QUE FLUYE" className="w-full h-full" />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "7.5%", width: "4.5%", aspectRatio: "87/28" }}>
          <img src="/images/consume/liv/fwp-logo.svg" alt="FWP" className="w-full h-full object-contain" />
        </div>
        {phase >= 3 && (
          <div className="absolute left-1/2 -translate-x-1/2" style={{ width: "31%", aspectRatio: "596/662", animation: "livSlideUp 1.2s cubic-bezier(0,0,0.58,1) forwards" }}>
            <Image src="/images/consume/liv/flotando.png" alt="LIV" fill className="object-contain" />
          </div>
        )}
        <style jsx>{`@keyframes livSlideUp { from { opacity:0; top:80%; } to { opacity:1; top:18%; } }`}</style>
      </main>
    );
  }

  // Phase 4: Gradient transition
  if (phase === 4) {
    return <main className="w-full h-screen bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#73acb3] to-[300%]" />;
  }

  // Phase 5: Detail view
  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#73acb3] to-[300%]">
      <ContentHeader prevHref="/consume/bienestar-integral" nextHref="/consume/reduce-activa" />

      {/* Left column */}
      <div className="absolute flex flex-col" style={{ left: "4.9%", top: "6%", bottom: "3%", width: "24%" }}>
        {/* LIV Logo - needs export from Figma */}
        <p className="font-poppins font-bold text-[4vw] text-[#73acb3] leading-none">LIV</p>
        <p className="font-poppins font-light text-[1.46vw] leading-[1.43] text-[#666] mt-[3%]">
          La fórmula perfecta para prolongar la saciedad<br />de manera natural.
        </p>

        {/* Ingredientes */}
        <div className="flex flex-col flex-1" style={{ gap: "4px", marginTop: "8%", marginBottom: "3%" }}>
          {componentes.map((c) => (
            <div key={c.label} className="flex items-center" style={{ gap: "0.5vw" }}>
              <img src={c.icon} alt="" style={{ width: "1.6vw", height: "1.6vw", flexShrink: 0 }} className="object-contain" />
              <p className="font-poppins font-semibold text-[0.68vw] text-[#585856] leading-none whitespace-nowrap">
                {c.label}
              </p>
            </div>
          ))}
        </div>

        {/* Banderas */}
        <div>
          <p className="font-poppins font-bold text-[0.73vw] text-[#585856] mb-[0.5vh]">DISPONIBLE:</p>
          <div className="flex items-center" style={{ gap: "0.4vw" }}>
            <img src="/images/consume/dosis-diaria/paises-disponible.svg" alt="Perú" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
            <img src="/images/consume/dosis-diaria/paises-grupo2.svg" alt="Colombia" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
            <img src="/images/consume/dosis-diaria/paises-grupo3.svg" alt="Chile" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
          </div>
        </div>
      </div>

      {/* Certificados - below nav buttons */}
      <div className="absolute flex items-center" style={{ right: "5.2%", top: "12%", gap: "1vw" }}>
        <img src="/images/consume/liv/cert-fwp.png" alt="FWP Quality" style={{ height: "4.2vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/liv/cert-quality.png" alt="Quality" style={{ height: "5vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/liv/cert-doctors.png" alt="Doctors" style={{ height: "5vw", width: "auto", objectFit: "contain" }} />
      </div>

      {/* Productos - doypack center, pote right */}
      <div className="absolute" style={{ left: "24.1%", top: "21.5%", width: "33.6%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/liv/doypack.png" alt="Doypack LIV" fill className="object-contain" />
      </div>
      <div className="absolute" style={{ left: "44.3%", top: "33.7%", width: "27.7%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/liv/pote.png" alt="Pote LIV" fill className="object-contain" />
      </div>

      {/* BENEFICIOS */}
      <div className="absolute" style={{ left: "76%", top: "25%", width: "18.8%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#73acb3] mb-[1.5vh]">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.2vh" }}>
          {beneficios.map((b, i) => (
            <div key={i} className="flex items-start" style={{ gap: "0.6vw" }}>
              <span className="text-[#73acb3] text-[0.6vw] leading-[1.55] mt-[0.3vw] shrink-0">○</span>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666]">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
