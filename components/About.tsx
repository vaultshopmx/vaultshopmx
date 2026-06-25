"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "+200", label: "Piezas vendidas" },
  { value: "100%", label: "Autenticidad garantizada" },
  { value: "MX", label: "Envíos a todo México" },
];

export default function About() {
  return (
    <section id="nosotros" className="bg-[#0D0D0D] py-28 px-4 sm:px-8 lg:px-16 border-t border-vault-border">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col gap-2">
            <p className="text-vault-muted text-[0.65rem] tracking-[0.45em] uppercase">Sobre nosotros</p>
            <h2 className="font-serif text-white text-[clamp(1.8rem,4vw,3rem)] leading-tight">
              El vault de los que saben.
            </h2>
          </div>

          <div className="w-10 h-px bg-gold" />

          <p className="text-vault-muted text-[0.9rem] leading-relaxed font-light">
            VaultShop nació de una obsesión por lo auténtico. Curada pieza por pieza,
            nuestra colección reúne streetwear high-end, calzado de diseñador y joyería fina
            seleccionada con criterio editorial — no volumen, sino valor.
          </p>

          <p className="text-vault-muted text-[0.9rem] leading-relaxed font-light">
            Cada artículo pasa por un proceso de verificación antes de llegar a ti.
            Compramos, consignamos y revendemos con total transparencia.
            Si no está aquí, lo buscamos para ti.
          </p>

          <a
            href="https://wa.me/521XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="self-start mt-2 px-6 py-2.5 border border-gold text-gold text-[0.7rem] tracking-[0.3em] uppercase hover:bg-gold hover:text-vault-black transition-all duration-400 font-light"
          >
            Contactar por WhatsApp
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-col gap-8"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="flex items-center gap-6 border-b border-vault-border pb-8 last:border-0 last:pb-0"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
            >
              <span className="font-serif text-gold text-[clamp(2rem,5vw,3rem)] leading-none w-28 shrink-0">
                {s.value}
              </span>
              <span className="text-vault-muted text-[0.75rem] tracking-[0.25em] uppercase">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
