"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, brands, categories, type Category } from "@/data/products";
import ProductCard from "./ProductCard";

type BrandFilter = string | "Todas";

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState<Category | "Todas">("Todas");
  const [activeBrand, setActiveBrand] = useState<BrandFilter>("Todas");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catMatch = activeCategory === "Todas" || p.category === activeCategory;
      const brandMatch = activeBrand === "Todas" || p.brand === activeBrand;
      return catMatch && brandMatch;
    });
  }, [activeCategory, activeBrand]);

  return (
    <section id="catalogo" className="bg-vault-black py-24 px-4 sm:px-8 lg:px-16">
      {/* Section header */}
      <motion.div
        className="mb-14 flex flex-col items-center text-center gap-3"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-vault-muted text-[0.65rem] tracking-[0.45em] uppercase">Colección</p>
        <h2 className="text-white font-serif text-[clamp(2rem,6vw,4rem)] leading-none tracking-wide">
          Catálogo
        </h2>
        <div className="w-10 h-px bg-gold mt-1" />
      </motion.div>

      {/* Filters */}
      <motion.div
        className="flex flex-col gap-4 mb-12"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {/* Category filter */}
        <div className="flex flex-wrap gap-2 justify-center">
          {(["Todas", ...categories] as const).map((cat) => (
            <FilterButton
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>

        {/* Brand filter */}
        <div className="flex flex-wrap gap-2 justify-center">
          {(["Todas", ...brands] as BrandFilter[]).map((b) => (
            <FilterButton
              key={b}
              label={b === "Todas" ? "Todas las marcas" : b}
              active={activeBrand === b}
              onClick={() => setActiveBrand(b)}
              small
            />
          ))}
        </div>
      </motion.div>

      {/* Product count */}
      <motion.p
        layout
        className="text-vault-muted text-[0.65rem] tracking-[0.3em] uppercase text-center mb-8"
      >
        {filtered.length} {filtered.length === 1 ? "pieza" : "piezas"}
      </motion.p>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 max-w-7xl mx-auto"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-vault-muted text-sm tracking-widest py-20"
        >
          Sin piezas disponibles en esta selección.
        </motion.p>
      )}
    </section>
  );
}

function FilterButton({
  label,
  active,
  onClick,
  small = false,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  small?: boolean;
}) {
  return (
    <motion.button
      data-hover
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={`relative px-4 py-1.5 text-[0.65rem] tracking-[0.28em] uppercase border transition-colors duration-300 ${
        small ? "py-1 px-3" : ""
      } ${
        active
          ? "border-gold text-gold bg-gold/5"
          : "border-vault-border text-vault-muted hover:border-white/40 hover:text-white/70"
      }`}
    >
      {label}
      {active && (
        <motion.div
          layoutId={small ? "brand-underline" : "cat-underline"}
          className="absolute bottom-0 left-0 right-0 h-px bg-gold"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
    </motion.button>
  );
}
