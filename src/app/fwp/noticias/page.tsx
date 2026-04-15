"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ContentHeader from "@/components/ContentHeader";

const easeOut = [0, 0, 0.58, 1] as const;

const news = [
  {
    img: "/images/card3/news2.png",
    title: "La perseverancia de\nManuel Guevara y Carolina Monroy",
    date: "17 Sept. 2025",
  },
  {
    img: "/images/card3/news1.png",
    title: "FWP acelera su expansión en LATAM:\nproyecciones para 2025",
    date: "8 May. 2025",
  },
  {
    img: "/images/card3/news3.png",
    title: "1058% de crecimiento en menos de un año: FWP\nredefine el éxito en la industria del bienestar",
    date: "10 Sep. 2025",
  },
];

export default function Card3Page() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Image src="/images/card3/bg.png" alt="Noticias BG" fill className="object-cover pointer-events-none" priority />

      <ContentHeader prevHref="/fwp/bienestar" nextHref="/fwp/medical" />

      {/* Título */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
        className="absolute top-[8%] md:top-[12%] left-1/2 -translate-x-1/2 text-center"
      >
        <h1 className="font-poppins font-bold text-2xl md:text-[48px] leading-tight text-black">
          LOS MEDIOS HABLAN<br />DE NOSOTROS
        </h1>
      </motion.div>

      {/* News cards */}
      <div className="absolute top-[25%] md:top-[31%] left-1/2 -translate-x-1/2 flex gap-3 md:gap-[40px] w-[95vw] max-w-[1400px] justify-center flex-wrap md:flex-nowrap px-4">
        {news.map((item, i) => (
          <motion.div
            key={item.date + i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOut, delay: 0.2 + i * 0.12 }}
            className="w-[80vw] md:w-[25vw] max-w-[431px] rounded-xl overflow-hidden cursor-pointer flex-shrink-0 group relative"
            style={{ aspectRatio: "431/604" }}
          >
            {/* Background image with hover zoom */}
            <div className="absolute inset-0 rounded-xl overflow-hidden">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover rounded-xl transition-transform duration-300 ease-out group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0 rounded-xl"
                style={{ background: "linear-gradient(180deg, rgba(237,237,239,0) 36%, rgb(229,229,230) 91%)" }}
              />
            </div>

            {/* VN Logo - positioned in lower half */}
            <div className="absolute top-[50%] left-[10%] w-[80%] h-[57%]">
              <Image src="/images/card3/vn-logo.png" alt="Viva el Networking" fill className="object-contain" />
            </div>

            {/* Text at bottom */}
            <div className="absolute bottom-[3%] left-0 right-0 text-center px-4">
              <p className="font-poppins font-bold text-[11px] md:text-[15px] leading-tight text-black whitespace-pre-line">
                {item.title}
              </p>
              <p className="font-poppins text-[11px] md:text-[15px] text-[#a1a1a2] mt-1">
                {item.date}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
