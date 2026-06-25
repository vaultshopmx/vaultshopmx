"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.6 },
  },
};

const letter = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { ease: [0.22, 1, 0.36, 1], duration: 0.7 } },
};

const LOGO = "VAULTSHOP".split("");

export default function Hero() {
  const scrollToCatalog = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-vault-black">
      {/* Background texture / gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-vault-black via-vault-black to-[#111] opacity-90" />

      {/* Subtle gold line top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Logo animated letter by letter */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <motion.div
          className="overflow-hidden"
          initial="hidden"
          animate="visible"
          variants={sentence}
        >
          <div className="flex gap-[0.05em]">
            {LOGO.map((char, i) => (
              <motion.span
                key={i}
                variants={letter}
                className="text-[clamp(3rem,14vw,10rem)] font-serif text-white tracking-[0.18em] leading-none select-none"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-[clamp(0.65rem,2vw,0.85rem)] text-vault-muted tracking-[0.45em] uppercase font-light"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Streetwear de lujo · Joyería fina · Reventa premium
        </motion.p>

        {/* Gold divider */}
        <motion.div
          className="w-12 h-px bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* CTA */}
        <motion.button
          onClick={scrollToCatalog}
          data-hover
          className="mt-4 px-8 py-3 border border-white/20 text-white text-[0.7rem] tracking-[0.35em] uppercase font-light hover:border-gold hover:text-gold transition-colors duration-500"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Ver Catálogo
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToCatalog}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-vault-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ChevronDown size={16} className="text-gold/60" />
        </motion.div>
      </motion.button>

      {/* Bottom gold line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
      />
    </section>
  );
}
