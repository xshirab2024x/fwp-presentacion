"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const beneficiosDreams = [
  "Ayuda a crear hábitos de sueño saludables y un descanso reparador.",
  "Promueve potencialmente el estado de ánimo.",
  "No daña al estómago y al sistema digestivo.",
];

const beneficiosKFuel = [
  "Promueve la cetosis en el cuerpo.",
  "Incentiva la quema de grasa.",
  "Incrementa la energía.",
  "Ayuda al control de peso.",
];

export default function SleepMadePage() {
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

  // Phase 2-3: Portada DREAMS & K-FUEL (split slogans + products)
  if (phase <= 3) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#f2f2f4]">
        {/* Dreams slogan - left (3 lines) */}
        <div className="absolute left-[-5.4%] top-[-11.8%]" style={{ width: "69.5%", height: "123.5%" }}>
          <img src="/images/consume/dreams-kfuel/slogan-d1.svg" alt="" className="absolute" style={{ top: "26.3%", left: "33.1%", width: "33.8%", height: "auto" }} />
          <img src="/images/consume/dreams-kfuel/slogan-d2.svg" alt="" className="absolute" style={{ top: "43%", left: "35.2%", width: "29.7%", height: "auto" }} />
          <img src="/images/consume/dreams-kfuel/slogan-d3.svg" alt="" className="absolute" style={{ top: "59.7%", left: "30.5%", width: "39%", height: "auto" }} />
        </div>
        {/* K-FUEL slogan - right (3 lines) */}
        <div className="absolute left-[35.9%] top-[-11.8%]" style={{ width: "69.5%", height: "123.5%" }}>
          <img src="/images/consume/dreams-kfuel/slogan-k1.svg" alt="" className="absolute" style={{ top: "26.4%", left: "28.5%", width: "43%", height: "auto" }} />
          <img src="/images/consume/dreams-kfuel/slogan-k2.svg" alt="" className="absolute" style={{ top: "43%", left: "35.9%", width: "28.2%", height: "auto" }} />
          <img src="/images/consume/dreams-kfuel/slogan-k3.svg" alt="" className="absolute" style={{ top: "59.6%", left: "31%", width: "38%", height: "auto" }} />
        </div>
        {/* FWP Logo */}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "7.5%", width: "4.5%", aspectRatio: "87/28" }}>
          <img src="/images/consume/dreams-kfuel/fwp-logo.svg" alt="FWP" className="w-full h-full object-contain" />
        </div>
        {/* Products animate in */}
        {phase >= 3 && (
          <>
            <div className="absolute" style={{ left: "9.3%", width: "43%", aspectRatio: "1/1", animation: "dreamsSlideUp 1.2s cubic-bezier(0,0,0.58,1) forwards" }}>
              <Image src="/images/consume/dreams-kfuel/dreams-flotando.png" alt="DREAMS" fill className="object-contain" />
            </div>
            <div className="absolute" style={{ left: "49.3%", width: "43.3%", aspectRatio: "1/1", animation: "kfuelSlideUp 1.2s cubic-bezier(0,0,0.58,1) 0.15s forwards", opacity: 0 }}>
              <Image src="/images/consume/dreams-kfuel/kfuel-flotando.png" alt="K-FUEL" fill className="object-contain" />
            </div>
          </>
        )}
        <style jsx>{`
          @keyframes dreamsSlideUp { from { opacity:0; top:80%; } to { opacity:1; top:13%; } }
          @keyframes kfuelSlideUp { from { opacity:0; top:80%; } to { opacity:1; top:13%; } }
        `}</style>
      </main>
    );
  }
  // Phase 4: Gradient transition (split gradient - blue left, orange right)
  if (phase === 4) {
    return (
      <main className="w-full h-screen" style={{ background: "linear-gradient(180deg, #f2f2f4 0%, rgba(242,242,244,0) 100%), linear-gradient(90deg, rgba(103,157,194,0.2) 0%, rgba(242,242,244,0) 50%, rgba(232,116,48,0.2) 100%), #f2f2f4" }} />
    );
  }

  // Phase 5: Detail view - split screen DREAMS (left) & K-FUEL (right)
  return (
    <main className="relative w-full h-screen overflow-hidden" style={{ background: "linear-gradient(180deg, #f2f2f4 0%, rgba(242,242,244,0) 100%), linear-gradient(90deg, rgba(103,157,194,0.2) 0%, rgba(242,242,244,0) 50%, rgba(232,116,48,0.2) 100%), #f2f2f4" }}>
      <ContentHeader prevHref="/consume/despierta-sentidos" nextHref="/consume/proximo" />

      {/* === LEFT SIDE: DREAMS === */}
      {/* Dreams Logo */}
      <div className="absolute" style={{ left: "4.9%", top: "8.3%", width: "20.8%" }}>
        <img src="/images/consume/dreams-kfuel/dreams-logo.svg" alt="DREAMS" className="w-full h-auto" />
      </div>
      <p className="absolute font-poppins font-light text-[#666]" style={{ left: "6%", top: "24.4%", width: "24%", fontSize: "1.46vw", lineHeight: 1.43 }}>
        Spray para lograr hábitos de sueño saludables.
      </p>

      {/* Dreams ingredients */}
      <div className="absolute flex items-center" style={{ left: "7.4%", top: "33.1%", gap: "1.2vw" }}>
        <div className="rounded-full border-2 border-[#679dc2] flex items-center justify-center" style={{ width: "3vw", height: "3vw" }}>
          <span className="text-[0.5vw] font-poppins font-semibold text-[#679dc2]">💤</span>
        </div>
        <div className="rounded-full border-2 border-[#679dc2] flex items-center justify-center" style={{ width: "3vw", height: "3vw" }}>
          <span className="text-[0.4vw] font-poppins font-semibold text-[#679dc2]">GABA</span>
        </div>
        <div className="rounded-full border-2 border-[#679dc2] flex items-center justify-center" style={{ width: "3vw", height: "3vw" }}>
          <span className="text-[0.5vw] font-poppins font-semibold text-[#679dc2]">🌿</span>
        </div>
      </div>
      <div className="absolute flex" style={{ left: "7.4%", top: "38.3%", gap: "2.2vw" }}>
        <p className="font-poppins font-semibold text-[0.83vw] text-[#585856] text-center" style={{ width: "3vw" }}>MELATONINA</p>
        <p className="font-poppins font-semibold text-[0.83vw] text-[#585856] text-center" style={{ width: "3vw" }}>GABA</p>
        <p className="font-poppins font-semibold text-[0.83vw] text-[#585856] text-center leading-tight" style={{ width: "4vw" }}>POLVO DE RAÍZ DE VALERIANA</p>
      </div>

      {/* Dreams BENEFICIOS */}
      <div className="absolute" style={{ left: "6%", top: "45.7%", width: "20%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#679dc2] mb-[1.5vh]">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.2vh" }}>
          {beneficiosDreams.map((b, i) => (
            <div key={i} className="flex items-start" style={{ gap: "0.6vw" }}>
              <span className="text-[#679dc2] text-[0.6vw] leading-[1.55] mt-[0.3vw] shrink-0">○</span>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666]">{b}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Dreams DISPONIBLE */}
      <div className="absolute" style={{ left: "6%", bottom: "3.5%" }}>
        <p className="font-poppins font-bold text-[0.73vw] text-[#585856] mb-[0.5vh]">DISPONIBLE:</p>
        <div className="flex items-center" style={{ gap: "0.4vw" }}>
          <img src="/images/consume/e-boost/flag-prox.png" alt="República Dominicana" style={{ height: "1.4vw", width: "2vw", objectFit: "cover" }} />
        </div>
      </div>

      {/* === CENTER: Products === */}
      <div className="absolute" style={{ left: "19.5%", top: "6.3%", width: "47.6%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/dreams-kfuel/spray-dreams.png" alt="Spray DREAMS" fill className="object-contain" />
      </div>
      <div className="absolute" style={{ left: "33.3%", top: "6.3%", width: "47.6%", aspectRatio: "1/1" }}>
        <Image src="/images/consume/dreams-kfuel/spray-kfuel.png" alt="Spray K-FUEL" fill className="object-contain" />
      </div>

      {/* === RIGHT SIDE: K-FUEL === */}
      {/* K-FUEL Logo */}
      <div className="absolute" style={{ right: "4.9%", top: "10.3%", width: "19%" }}>
        <img src="/images/consume/dreams-kfuel/kfuel-logo.svg" alt="K-FUEL" className="w-full h-auto" />
      </div>
      <p className="absolute font-poppins font-light text-[#666] text-right" style={{ right: "6%", top: "24.4%", width: "21%", fontSize: "1.46vw", lineHeight: 1.43 }}>
        La dosis de energía que acelera la quema de grasa.
      </p>

      {/* K-FUEL ingredient */}
      <div className="absolute flex items-center justify-end" style={{ right: "7.4%", top: "33.1%", gap: "1.2vw" }}>
        <div className="rounded-full border-2 border-[#e87430] flex items-center justify-center" style={{ width: "3vw", height: "3vw" }}>
          <span className="text-[0.4vw] font-poppins font-semibold text-[#e87430]">KETO BHB</span>
        </div>
      </div>
      <div className="absolute flex justify-end" style={{ right: "7.4%", top: "38.3%" }}>
        <p className="font-poppins font-semibold text-[0.83vw] text-[#585856] text-center" style={{ width: "3vw" }}>KETO BHB</p>
      </div>

      {/* K-FUEL BENEFICIOS */}
      <div className="absolute text-right" style={{ right: "6%", top: "45.7%", width: "21%" }}>
        <p className="font-poppins font-semibold text-[1.46vw] text-[#e87430] mb-[1.5vh] text-right">BENEFICIOS</p>
        <div className="flex flex-col" style={{ gap: "1.2vh" }}>
          {beneficiosKFuel.map((b, i) => (
            <div key={i} className="flex items-start justify-end" style={{ gap: "0.6vw" }}>
              <p className="font-poppins text-[1.04vw] leading-[1.55] text-[#666] text-right">{b}</p>
              <span className="text-[#e87430] text-[0.6vw] leading-[1.55] mt-[0.3vw] shrink-0">○</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
