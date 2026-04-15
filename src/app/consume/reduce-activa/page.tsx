"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const componentes = [
  { label: "TÉ VERDE", icon: "/images/consume/24burn/icon-te-verde.svg" },
  { label: "PANAX GINSENG", icon: "/images/consume/24burn/icon-panax.svg" },
  { label: "L-CARNITINA", icon: "/images/consume/24burn/icon-carnitina.svg" },
  { label: "EXTRACTO DE GUARANÁ", icon: "/images/consume/24burn/icon-guarana.svg" },
  { label: "KELP", icon: "/images/consume/24burn/icon-kelp.svg" },
  { label: "VITAMINA A", icon: "/images/consume/24burn/icon-vita.svg" },
  { label: "VITAMINA B2", icon: "/images/consume/24burn/icon-vitb2.svg" },
  { label: "VITAMINA B3", icon: "/images/consume/24burn/icon-vitb3.svg" },
];

const beneficios = [
  "Acelera el metabolismo.",
  "Incrementa la sensación de saciedad para la pérdida de peso.",
  "Incrementa el rendimiento deportivo.",
  "Activación efectiva física y mental.",
  "Reduce el estrés y la sensación de fatiga.",
  "Regula la glicemia y el colesterol.",
];

export default function ReduceActivaPage() {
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

  // Phase 2-3: Portada 24BURN
  if (phase <= 3) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4]">
        <div className="absolute left-[3.3%] top-[-30%] overflow-hidden" style={{ width: "90.2%", aspectRatio: "1/1" }}>
          <img src="/images/consume/24burn/slogan1.svg" alt="" className="absolute" style={{ top: "36.7%", left: "8.1%", width: "82%", height: "auto" }} />
          <img src="/images/consume/24burn/slogan2.svg" alt="" className="absolute" style={{ top: "49.3%", left: "10.4%", width: "78%", height: "auto" }} />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "7.5%", width: "4.5%", aspectRatio: "87/28" }}>
          <img src="/images/consume/24burn/fwp-logo.svg" alt="FWP" className="w-full h-full object-contain" />
        </div>
        {phase >= 3 && (
          <div className="absolute left-1/2 -translate-x-1/2" style={{ width: "49.3%", aspectRatio: "1/1", animation: "burnSlideUp 1.2s cubic-bezier(0,0,0.58,1) forwards" }}>
            <div className="-rotate-[30deg] w-full h-full">
              <Image src="/images/consume/24burn/flotando.png" alt="24BURN" fill className="object-contain" />
            </div>
          </div>
        )}
        <style jsx>{`@keyframes burnSlideUp { from { opacity:0; top:80%; } to { opacity:1; top:15%; } }`}</style>
      </main>
    );
  }
  if (phase === 4) {
    return <main className="w-full h-screen bg-gradient-to-b from-[#f2f2f4] from-[17%] to-[#9ac31c] to-[300%]" />;
  }

  // Phase 5: Detail view
  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f2f2f4] from-[17%] to-[#9ac31c] to-[300%]">
      <ContentHeader prevHref="/consume/ligereza" nextHref="/consume/despierta-sentidos" />

      {/* Left column */}
      <div className="absolute flex flex-col" style={{ left: "4.9%", top: "6%", bottom: "3%", width: "24%" }}>
        {/* 24BURN Logo */}
        <img src="/images/consume/24burn/burn-logo.svg" alt="24BURN" className="w-full h-auto" />
        <p className="font-poppins font-light text-[1.46vw] leading-[1.43] text-[#666] mt-[3%]">
          Activa tu cuerpo con el quemador de grasa.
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
            <img src="/images/consume/dosis-diaria/paises-grupo3.svg" alt="Chile" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
          </div>
        </div>
      </div>

      {/* Certificados - below nav */}
      <div className="absolute flex items-center" style={{ right: "5.2%", top: "12%", gap: "1vw" }}>
        <img src="/images/consume/24burn/cert-fwp.png" alt="FWP" style={{ height: "4.2vw", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/24burn/cert-haccp.png" alt="HACCP" style={{ height: "5vw", width: "auto", objectFit: "contain" }} />
      </div>

      {/* Producto - center */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2" style={{ width: "40.2%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/24burn/pote.png" alt="24BURN" fill className="object-contain" />
      </div>

      {/* BENEFICIOS */}
      <div className="absolute" style={{ left: "76%", top: "25%", width: "18.8%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#9ac31c] mb-[1.5vh]">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.2vh" }}>
          {beneficios.map((b, i) => (
            <div key={i} className="flex items-start" style={{ gap: "0.6vw" }}>
              <span className="text-[#9ac31c] text-[0.6vw] leading-[1.55] mt-[0.3vw] shrink-0">○</span>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666]">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
