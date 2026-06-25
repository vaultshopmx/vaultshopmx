"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { type Product } from "@/data/products";

const TAG_STYLES: Record<string, string> = {
  NEW: "bg-white text-vault-black",
  HOT: "bg-gold text-vault-black",
  SOLD: "bg-vault-muted/30 text-vault-muted line-through",
};

export default function ProductCard({ product }: { product: Product }) {
  const fmt = (n: number) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);

  return (
    <motion.article
      data-hover
      className="group relative flex flex-col cursor-pointer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image wrapper */}
      <div className="relative overflow-hidden bg-vault-gray aspect-[3/4]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-vault-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center gap-3 p-4">
          {product.description && (
            <p className="text-white/80 text-[0.7rem] tracking-[0.2em] text-center uppercase">
              {product.description}
            </p>
          )}
          <div className="w-8 h-px bg-gold" />
          <span className="text-white text-[0.65rem] tracking-[0.3em] uppercase">
            Consultar disponibilidad
          </span>
        </div>

        {/* Tag badge */}
        {product.tag && (
          <span
            className={`absolute top-3 left-3 text-[0.6rem] tracking-[0.2em] uppercase px-2 py-1 font-medium ${TAG_STYLES[product.tag] ?? ""}`}
          >
            {product.tag}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="pt-3 pb-1 flex flex-col gap-0.5">
        <p className="text-vault-muted text-[0.65rem] tracking-[0.25em] uppercase">{product.brand}</p>
        <h3 className="text-white text-[0.85rem] font-light leading-snug">{product.name}</h3>
        <p className="text-gold text-[0.85rem] tracking-wide mt-1">{fmt(product.price)}</p>
      </div>
    </motion.article>
  );
}
