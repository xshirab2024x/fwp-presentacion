"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const componentes = [
  { icon: "/images/consume/dosis-diaria/resveratrol.svg", label: "RESVERATROL" },
  { icon: "/images/consume/dosis-diaria/vitc.svg", label: "VITAMINA C" },
  { icon: "/images/consume/dosis-diaria/q10.svg", label: "Q10" },
  { icon: "/images/consume/dosis-diaria/magnesio.svg", label: "MAGNESIO" },
  { icon: "/images/consume/dosis-diaria/zinc.svg", label: "ZINC" },
];

const beneficios = [
  "Mejora la salud de la piel, uñas y cabello.",
  "Fortalece el sistema inmunológico.",
  "Vitalidad general.",
  "Proteínas que ayudan a fortalecer las articulaciones y músculos.",
];

export default function DosisPage() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2400);
    const t4 = setTimeout(() => setPhase(4), 4400);
    const t5 = setTimeout(() => setPhase(5), 5000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  if (phase === 0) {
    return (
      <main className="relative w-full h-screen overflow-hidden">
        <Image src="/images/consume/bg.png" alt="BG" fill className="object-cover" />
      </main>
    );
  }
  if (phase === 1) {
    return <main className="w-full h-screen bg-[#f2f2f4]"></main>;
  }
  if (phase <= 3) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4]">
        <div className="absolute overflow-hidden" style={{ left: "5%", top: 0, width: "90%", height: "99%" }}>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "77.4%", aspectRatio: "1339/534" }}>
            <img src="/images/consume/dosis-diaria/slogan.svg" alt="DOSIS DIARIA DE JUVENTUD" className="w-full h-full" />
          </div>
        </div>
        <div className="absolute" style={{ left: "47.8%", top: "89.9%", width: "4.5%", aspectRatio: "87/28" }}>
          <img src="/images/consume/dosis-diaria/fwp-logo.svg" alt="FWP" className="w-full h-full object-contain" />
        </div>
        {phase >= 3 && (
          <div className="absolute" style={{ left: "35%", width: "30.1%", aspectRatio: "1/1", animation: "slideUp 1.2s cubic-bezier(0,0,0.58,1) forwards" }}>
            <Image src="/images/consume/dosis-diaria/producto.png" alt="Producto" fill className="object-contain" />
          </div>
        )}
        <style jsx>{`@keyframes slideUp { from { opacity:0; top:80%; } to { opacity:1; top:20.3%; } }`}</style>
      </main>
    );
  }
  if (phase === 4) {
    return <main className="w-full h-screen bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#b44d90] to-[220%]"></main>;
  }

  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f2f2f4] from-[45%] to-[#b44d90] to-[220%]">
      <ContentHeader prevHref="/consume" nextHref="/consume/potencia-energia" />

      {/* Left column: Logo + subtitle + ingredientes + banderas */}
      <div className="absolute flex flex-col" style={{ left: "4.9%", top: "6%", bottom: "3%", width: "24%" }}>
        {/* Logo RENOVA */}
        <img src="/images/consume/dosis-diaria/logo-renova.svg" alt="RENOVA" className="w-full h-auto" />
        <p className="font-poppins font-light text-[1.46vw] leading-[1.4] text-[#666] mt-[3%]">
          Colágeno hidrolizado con biopéptidos activos.
        </p>

        {/* Componentes */}
        <div className="flex flex-col flex-1" style={{ gap: "8px", marginTop: "8%", marginBottom: "3%" }}>
          {componentes.map((c) => (
            <div key={c.label} className="flex items-center" style={{ gap: "0.5vw" }}>
              <img src={c.icon} alt={c.label} style={{ width: "1.6vw", height: "1.6vw", flexShrink: 0 }} className="object-contain" />
              <p className="font-poppins font-semibold text-[0.68vw] text-[#585856] leading-none whitespace-nowrap">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Banderas */}
        <div>
          <p className="font-poppins font-bold text-[0.73vw] text-[#585856] mb-[0.5vh]">DISPONIBLE EN:</p>
          <div className="flex items-center" style={{ gap: "0.4vw" }}>
            <img src="/images/consume/dosis-diaria/paises-disponible.svg" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
            <img src="/images/consume/dosis-diaria/paises-grupo2.svg" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
            <img src="/images/consume/dosis-diaria/paises-grupo3.svg" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "contain" }} />
            <img src="/images/consume/dosis-diaria/flag-rect1.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
            <img src="/images/consume/dosis-diaria/flag-rect2.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
            <img src="/images/consume/dosis-diaria/flag-rect3.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
            <img src="/images/consume/dosis-diaria/flag-rect4.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
            <img src="/images/consume/dosis-diaria/flag-rect5.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
          </div>
          <p className="font-poppins font-bold text-[0.73vw] text-[#585856] mt-[0.8vh] mb-[0.3vh]">PRÓXIMAMENTE:</p>
          <div className="flex items-center">
            <img src="/images/consume/dosis-diaria/flag-prox.png" alt="" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
          </div>
        </div>
      </div>

      {/* Marcas: Peptan, GELITA, Quality seal, Doctors seal */}
      <div className="absolute flex items-center" style={{ left: "65.8%", top: "11%", gap: "1vw" }}>
        <img src="/images/consume/dosis-diaria/peptan.svg" alt="Peptan" style={{ height: "1.1vw", width: "3.4vw" }} />
        <img src="/images/consume/dosis-diaria/gelita.png" alt="Gelita" style={{ height: "1.5vw", width: "auto" }} />
        <div className="rounded-full border-2 border-[#b44d90] flex flex-col items-center justify-center" style={{ width: "3.5vw", height: "3.5vw", flexShrink: 0 }}>
          <span className="text-[0.4vw] text-[#b44d90] font-poppins">PREMIUM</span>
          <span className="text-[0.5vw] font-bold text-[#b44d90] font-poppins">QUALITY</span>
          <span className="text-[0.4vw] text-[#b44d90] font-poppins">INGREDIENTS</span>
        </div>
        <div className="rounded-full border-2 border-[#b44d90] flex flex-col items-center justify-center" style={{ width: "3.5vw", height: "3.5vw", flexShrink: 0 }}>
          <span className="text-[0.3vw] text-[#b44d90] font-poppins">Formulated by</span>
          <span className="text-[0.5vw] font-bold text-[#b44d90] font-poppins">DOCTORS</span>
          <span className="text-[0.3vw] text-[#b44d90] font-poppins">Formulated by</span>
        </div>
      </div>

      {/* Productos */}
      <div className="absolute" style={{ left: "18.9%", top: "35.4%", width: "22.2%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/dosis-diaria/pote-colombia.png" alt="Pote Colombia" fill className="object-contain" />
      </div>
      <div className="absolute" style={{ left: "25.2%", top: "18.1%", width: "33.9%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/dosis-diaria/doypack.png" alt="Doypack" fill className="object-contain" />
      </div>
      <div className="absolute" style={{ left: "45.1%", top: "41.2%", width: "20.3%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/dosis-diaria/pote-negro.png" alt="Pote Negro" fill className="object-contain" />
      </div>
      <div className="absolute" style={{ left: "56%", top: "39.1%", width: "20.5%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/dosis-diaria/pote-rosa.png" alt="Pote Rosa" fill className="object-contain" />
      </div>

      {/* Beneficios */}
      <div className="absolute" style={{ left: "75.2%", top: "31%", width: "18.8%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#b44d90] mb-[2vh]">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.5vh" }}>
          {beneficios.map((b, i) => (
            <div key={i} className="flex" style={{ gap: "0.6vw" }}>
              <span className="text-[#b44d90] text-[1vw] leading-[1.55] shrink-0">○</span>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666]">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
