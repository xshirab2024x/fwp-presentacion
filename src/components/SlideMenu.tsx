"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const easeOut = [0, 0, 0.58, 1] as const;

const slides = [
  { src: "/images/slide-1.png", alt: "Premios", href: "/fwp/premios" },
  { src: "/images/slide-2.png", alt: "Bienestar", href: "/fwp/bienestar" },
  { src: "/images/slide-3.png", alt: "Noticias", href: "/fwp/noticias" },
  { src: "/images/slide-4.png", alt: "Medical", href: "/fwp/medical" },
];

interface SlideMenuProps {
  onCardClick: (href: string) => void;
  isExiting: boolean;
}

export default function SlideMenu({ onCardClick, isExiting }: SlideMenuProps) {
  return (
    <div className="absolute bottom-6 md:bottom-[110px] left-1/2 -translate-x-1/2 flex gap-3 md:gap-[43px] w-[95vw] max-w-[1649px] overflow-visible px-2 md:px-0 pb-2">
      {slides.map((slide, i) => (
        <motion.button
          key={slide.alt}
          onClick={() => onCardClick(slide.href)}
          initial={{ opacity: 0, y: 40 }}
          animate={
            isExiting
              ? { opacity: 0, y: 300 }
              : { opacity: 1, y: 0 }
          }
          transition={
            isExiting
              ? { duration: 0.6, delay: i * 0.05, ease: easeOut }
              : { duration: 0.5, delay: 0.3 + i * 0.1 }
          }
          whileHover={isExiting ? {} : { y: -15, transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] } }}
          className="block min-w-[200px] md:min-w-0 w-full md:w-1/4 aspect-video rounded-[20px] border border-[#a9a9af] overflow-hidden relative cursor-pointer"
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
          />
        </motion.button>
      ))}
    </div>
  );
}
