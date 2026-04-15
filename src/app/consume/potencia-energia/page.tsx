"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const componentes = [
  { label: "MACA NEGRA", icon: "/images/consume/e-boost/icon-maca-new.svg" },
  { label: "GUARANÁ", icon: "/images/consume/e-boost/icon-guarana.svg" },
  { label: "TÉ NEGRO", icon: "/images/consume/e-boost/icon-te-negro.svg" },
  { label: "YERBA MATE", icon: "/images/consume/e-boost/icon-yerba-mate.svg" },
  { label: "CHOCATADURO", extra: "(COLOMBIA)", icon: "/images/consume/e-boost/icon-chontaduro.svg" },
  { label: "HUANARPO", extra: "(PERÚ)", icon: "/images/consume/e-boost/icon-huanarpo.svg" },
  { label: "FIBRA DE BAMBOO", icon: "/images/consume/e-boost/icon-fibra-bamboo.svg" },
  { label: "LEUCINA", icon: "/images/consume/e-boost/icon-leucina.svg" },
  { label: "ISOLEUCINA", icon: "/images/consume/e-boost/icon-isoleucina.svg" },
  { label: "VALINA", icon: "/images/consume/e-boost/icon-valina.svg" },
  { label: "ALGARROBO", icon: "/images/consume/e-boost/icon-algarrobo.svg" },
];

const beneficios = [
  "Energía saludable potenciadora.",
  "Mejora la actitud positiva.",
  "Elimina la sensación de fatiga, cansancio y burn out.",
  "Incremento del enfoque y de la concentración.",
  "Mix de aminoácidos.",
];

export default function PotenciaEnergiaPage() {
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

  // Phase 2-3: Portada E-BOOST (slogan + product animation)
  if (phase <= 3) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4]">
        {/* Slogan SVG - centered */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "87.9%", aspectRatio: "1/1" }}>
          <img src="/images/consume/e-boost/slogan.svg" alt="POTENCIA, ENFOQUE Y ENERGÍA" className="w-full h-full" />
        </div>

        {/* FWP Logo - bottom center */}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "7.5%", width: "4.5%", aspectRatio: "87/28" }}>
          <img src="/images/consume/e-boost/fwp-logo.svg" alt="FWP" className="w-full h-full object-contain" />
        </div>

        {/* Doypack product - rotated, animates up */}
        {phase >= 3 && (
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{ width: "30%", aspectRatio: "1/1", animation: "eboostSlideUp 1.2s cubic-bezier(0,0,0.58,1) forwards" }}
          >
            <div className="-rotate-[30deg] w-full h-full">
              <Image src="/images/consume/e-boost/doypack.png" alt="E-BOOST Doypack" fill className="object-contain" />
            </div>
          </div>
        )}

        <style jsx>{`@keyframes eboostSlideUp { from { opacity:0; top:80%; } to { opacity:1; top:20%; } }`}</style>
      </main>
    );
  }

  // Phase 4: Gradient transition
  if (phase === 4) {
    return <main className="w-full h-screen bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#e8521d] to-[280%]" />;
  }

  // Phase 5: Detail view
  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#e8521d] to-[280%]">
      <ContentHeader prevHref="/consume/dosis-diaria" nextHref="/consume/bienestar-integral" />

      {/* Left column: Logo + subtitle + ingredientes + banderas */}
      <div className="absolute flex flex-col" style={{ left: "4.9%", top: "6%", bottom: "3%", width: "24%" }}>
        {/* E-BOOST Logo */}
        <img src="/images/consume/e-boost/eboost-logo.png" alt="E-BOOST" className="w-full h-auto" />
        <p className="font-poppins font-light text-[1.46vw] leading-[1.43] text-[#666] mt-[3%]">
          La combinación de energía más inteligente y efectiva.
        </p>

        {/* Ingredientes */}
        <div className="flex flex-col flex-1 justify-center" style={{ gap: "4px", marginTop: "3%", marginBottom: "3%" }}>
          {componentes.map((c) => (
            <div key={c.label} className="flex items-center" style={{ gap: "0.5vw" }}>
              <img src={c.icon} alt="" style={{ width: "1.6vw", height: "1.6vw", flexShrink: 0 }} className="object-contain" />
              <p className="font-poppins font-semibold text-[0.68vw] text-[#585856] leading-none whitespace-nowrap">
                {c.label}
                {c.extra && <span className="font-light"> {c.extra}</span>}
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
            <img src="/images/consume/e-boost/flag-rect1.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
            <img src="/images/consume/e-boost/flag-rect2.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
            <img src="/images/consume/e-boost/flag-rect3.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
            <img src="/images/consume/e-boost/flag-rect4.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
          </div>
          <p className="font-poppins font-bold text-[0.73vw] text-[#585856] mt-[0.8vh] mb-[0.3vh]">PRÓXIMAMENTE:</p>
          <div className="flex items-center">
            <img src="/images/consume/e-boost/flag-prox.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
          </div>
        </div>
      </div>

      {/* Certificados - top right */}
      <div className="absolute flex items-center" style={{ right: "5.2%", top: "11.7%", gap: "1.2vw" }}>
        <img src="/images/consume/e-boost/certificados1.svg" alt="Certificados" style={{ height: "6.6vh", width: "auto", objectFit: "contain" }} />
        <img src="/images/consume/e-boost/certificados2.svg" alt="Certificados" style={{ width: "5vw", height: "auto", objectFit: "contain" }} />
      </div>

      {/* Productos - center */}
      <div className="absolute" style={{ left: "26.3%", top: "23.5%", width: "34.2%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/e-boost/doypack-large.png" alt="Doypack E-BOOST" fill className="object-contain" />
      </div>
      <div className="absolute" style={{ left: "45.3%", top: "40.4%", width: "24.2%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/e-boost/caja.png" alt="Caja E-BOOST" fill className="object-contain" />
      </div>

      {/* BENEFICIOS - right side */}
      <div className="absolute" style={{ left: "76%", top: "31%", width: "18.8%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#e8521d] mb-[1.5vh]">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.2vh" }}>
          {beneficios.map((b, i) => (
            <div key={i} className="flex items-start" style={{ gap: "0.6vw" }}>
              <span className="text-[#e8521d] text-[0.6vw] leading-[1.55] mt-[0.3vw] shrink-0">○</span>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666]">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
