"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const componentes = [
  { label: "SACHA INCHI", icon: "/images/consume/omega360/icon-sacha.svg" },
  { label: "ALGAS MARINAS", icon: "/images/consume/omega360/icon-algas.svg" },
  { label: "FRUCTOOLIGOSACÁRIDOS (FOS)", icon: "/images/consume/omega360/icon-fos.svg" },
];

const beneficios = [
  "Mejora la salud cardiovascular.",
  "Optimiza el perfil lipídico y el metabolismo.",
  "Propiedades antiinflamatorias.",
  "Refuerza la salud articular.",
];

export default function BienestarIntegralPage() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2400);
    const t4 = setTimeout(() => setPhase(4), 4400);
    const t5 = setTimeout(() => setPhase(5), 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  // Phase 0: BG from consume
  if (phase === 0) {
    return (
      <main className="relative w-full h-screen overflow-hidden">
        <Image src="/images/consume/bg.png" alt="BG" fill className="object-cover" />
      </main>
    );
  }
  // Phase 1: Blank gray
  if (phase === 1) {
    return <main className="w-full h-screen bg-[#f2f2f4]" />;
  }

  // Phase 2-3: Portada OMEGA 360
  if (phase <= 3) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4]">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "95.3%", aspectRatio: "1/1" }}>
          <img src="/images/consume/omega360/slogan.svg" alt="OMEGA 360" className="w-full h-full" />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "7.5%", width: "4.5%", aspectRatio: "87/28" }}>
          <img src="/images/consume/omega360/fwp-logo.svg" alt="FWP" className="w-full h-full object-contain" />
        </div>
        {phase >= 3 && (
          <div className="absolute left-1/2 -translate-x-1/2" style={{ width: "52%", aspectRatio: "1000/889", animation: "omega360SlideUp 1.2s cubic-bezier(0,0,0.58,1) forwards" }}>
            <div className="-rotate-[15deg] w-full h-full">
              <Image src="/images/consume/omega360/pote.png" alt="OMEGA 360" fill className="object-contain" />
            </div>
          </div>
        )}
        <style jsx>{`@keyframes omega360SlideUp { from { opacity:0; top:80%; } to { opacity:1; top:15%; } }`}</style>
      </main>
    );
  }
  // Phase 4: Gradient transition
  if (phase === 4) {
    return <main className="w-full h-screen bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#2ba6d3] to-[180%]" />;
  }

  // Phase 5: Detail view
  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#2ba6d3] to-[180%]">
      <ContentHeader prevHref="/consume/potencia-energia" nextHref="/consume/ligereza" />

      {/* Left column: Logo + subtitle + ingredientes + banderas */}
      <div className="absolute flex flex-col" style={{ left: "4.9%", top: "6%", bottom: "3%", width: "24%" }}>
        {/* OMEGA360 Logo */}
        <img src="/images/consume/omega360/omega360-logo.svg" alt="OMEGA 360" className="w-full h-auto" />
        <p className="font-poppins font-light text-[1.46vw] leading-[1.43] text-[#666] mt-[5%]">
          Gomitas masticables de alta concentración y pureza molecular.
        </p>

        {/* Ingredientes */}
        <div className="flex flex-col flex-1" style={{ gap: "8px", marginTop: "8%", marginBottom: "3%" }}>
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
            <img src="/images/consume/omega360/paises.svg" alt="Perú" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
          </div>
          <p className="font-poppins font-bold text-[0.73vw] text-[#585856] mt-[0.8vh] mb-[0.3vh]">PRÓXIMAMENTE:</p>
          <div className="flex items-center">
            <img src="/images/consume/omega360/paises-prox.svg" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
          </div>
          <p className="font-poppins text-[0.6vw] text-[#585856] mt-[1vh]">
            *Cantidades de EPA y DHA en base a un consumo diario de 4 gomitas.
          </p>
        </div>
      </div>

      {/* Certificados - top right */}
      <div className="absolute flex items-center" style={{ right: "5.2%", top: "13%", gap: "1vw" }}>
        <img src="/images/consume/omega360/cert1.png" alt="" style={{ height: "5vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/omega360/cert2.png" alt="" style={{ height: "5vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/omega360/cert3.png" alt="" style={{ height: "5vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/omega360/cert4.png" alt="" style={{ height: "5vw", width: "auto", objectFit: "contain" }} />
      </div>

      {/* Producto - center */}
      <div className="absolute" style={{ left: "30.5%", top: "21.5%", width: "38.4%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/omega360/pote-large.png" alt="OMEGA 360" fill className="object-contain" />
      </div>

      {/* BENEFICIOS - right side */}
      <div className="absolute" style={{ left: "76%", top: "31%", width: "18.8%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#2ba6d3] mb-[1.5vh]">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.2vh" }}>
          {beneficios.map((b, i) => (
            <div key={i} className="flex items-start" style={{ gap: "0.6vw" }}>
              <span className="text-[#2ba6d3] text-[0.6vw] leading-[1.55] mt-[0.3vw] shrink-0">○</span>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666]">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
