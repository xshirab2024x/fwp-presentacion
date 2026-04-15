"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const componentes = [
  { label: "MACA", icon: "/images/consume/scentia/icon-maca.svg" },
  { label: "PANAX GINSENG", icon: "/images/consume/scentia/icon-panax.svg" },
  { label: "JENGIBRE", icon: "/images/consume/scentia/icon-jengibre.svg" },
  { label: "PIEL DE MANZANA", icon: "/images/consume/scentia/icon-manzana.svg" },
  { label: "L-ARGININA", icon: "/images/consume/scentia/icon-arginina.svg" },
  { label: "ORUJO DE UVA", icon: "/images/consume/scentia/icon-uva.svg" },
  { label: "COLÁGENO", icon: "/images/consume/scentia/icon-colageno.svg" },
  { label: "SELENIO", icon: "/images/consume/scentia/icon-selenio.svg" },
  { label: "MIX VITAMINÍCO (B3, B5, B6, B12, E)", icon: "/images/consume/scentia/icon-vitamix.svg" },
  { label: "ZINC", icon: "/images/consume/scentia/icon-zinc.svg" },
  { label: "CANELA", icon: "/images/consume/scentia/icon-canela.svg" },
];

const beneficios = [
  "Energía y vitalidad natural.",
  "Soporte cognitivo y concentración.",
  "EnoStim® mejora la circulación y potencia la salud sexual.",
  "Fortalecimiento del sistema inmunológico.",
  "Salud y belleza desde adentro.",
];

export default function DespiertaSentidosPage() {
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
  if (phase === 1) return <main className="w-full h-screen bg-[#f2f2f4]" />;

  // Phase 2-3: Portada SCENTIA
  if (phase <= 3) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4]">
        <div className="absolute left-[12.4%] top-[-16.8%] overflow-hidden" style={{ width: "75.1%", aspectRatio: "1/1" }}>
          <img src="/images/consume/scentia/slogan1.svg" alt="" className="absolute" style={{ top: "33.2%", left: "18.3%", width: "63.5%", height: "auto" }} />
          <img src="/images/consume/scentia/slogan2.svg" alt="" className="absolute" style={{ top: "52%", left: "7.8%", width: "84.5%", height: "auto" }} />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "7.5%", width: "4.5%", aspectRatio: "87/28" }}>
          <img src="/images/consume/scentia/fwp-logo.svg" alt="FWP" className="w-full h-full object-contain" />
        </div>
        {phase >= 3 && (
          <div className="absolute left-1/2 -translate-x-1/2" style={{ width: "38.1%", aspectRatio: "732/801", animation: "scentiaSlideUp 1.2s cubic-bezier(0,0,0.58,1) forwards" }}>
            <div className="-rotate-[15deg] w-full h-full">
              <Image src="/images/consume/scentia/doypack.png" alt="SCENTIA" fill className="object-contain" />
            </div>
          </div>
        )}
        <style jsx>{`@keyframes scentiaSlideUp { from { opacity:0; top:80%; } to { opacity:1; top:12%; } }`}</style>
      </main>
    );
  }
  if (phase === 4) {
    return <main className="w-full h-screen bg-gradient-to-b from-[#f2f2f4] from-[17%] to-[#ac7755] to-[300%]" />;
  }

  // Phase 5: Detail view
  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f2f2f4] from-[17%] to-[#ac7755] to-[300%]">
      <ContentHeader prevHref="/consume/reduce-activa" nextHref="/consume/sleep-made" />

      {/* Left column */}
      <div className="absolute flex flex-col" style={{ left: "4.5%", top: "6%", bottom: "3%", width: "24%" }}>
        {/* SCENTIA Logo */}
        <img src="/images/consume/scentia/scentia-logo.svg" alt="SCENTIA" className="w-full h-auto" />
        <p className="font-poppins font-light text-[1.46vw] leading-[1.43] text-[#666] mt-[3%]">
          Café que potencia la mente, cuerpo y los sentidos desde adentro.
        </p>

        {/* Ingredientes */}
        <div className="flex flex-col flex-1" style={{ gap: "8px", marginTop: "8%", marginBottom: "3%" }}>
          {componentes.map((c) => (
            <div key={c.label} className="flex items-center" style={{ gap: "0.5vw" }}>
              <img src={c.icon} alt="" style={{ width: "1.5vw", height: "1.5vw", flexShrink: 0 }} className="object-contain" />
              <p className="font-poppins font-semibold text-[0.62vw] text-[#585856] leading-none whitespace-nowrap">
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
          </div>
          <p className="font-poppins font-bold text-[0.73vw] text-[#585856] mt-[0.8vh] mb-[0.3vh]">PRÓXIMAMENTE:</p>
          <div className="flex items-center">
            <img src="/images/consume/e-boost/flag-prox.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
          </div>
        </div>
      </div>

      {/* Certificados - below nav */}
      <div className="absolute flex items-center" style={{ right: "5.2%", top: "12%", gap: "1vw" }}>
        <img src="/images/consume/scentia/cert1.png" alt="" style={{ height: "4.2vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/scentia/cert2.png" alt="" style={{ height: "4.2vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/scentia/cert3.png" alt="" style={{ height: "4.2vw", width: "auto", objectFit: "contain" }} />
      </div>

      {/* Productos - 2 doypacks */}
      <div className="absolute" style={{ left: "18.4%", top: "21.1%", width: "41.3%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/scentia/doypack3.png" alt="Doypack SCENTIA" fill className="object-contain" />
      </div>
      <div className="absolute" style={{ left: "37.9%", top: "21.1%", width: "41.3%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/scentia/doypack2.png" alt="Doypack SCENTIA 2" fill className="object-contain" />
      </div>

      {/* BENEFICIOS */}
      <div className="absolute" style={{ left: "76%", top: "25%", width: "18.8%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#ac7755] mb-[1.5vh]">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.2vh" }}>
          {beneficios.map((b, i) => (
            <div key={i} className="flex items-start" style={{ gap: "0.6vw" }}>
              <span className="text-[#ac7755] text-[0.6vw] leading-[1.55] mt-[0.3vw] shrink-0">○</span>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666]">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
