"use client";

import { motion } from "framer-motion";
import { Instagram, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "521XXXXXXXXXX"; // ← reemplaza con tu número real (sin + ni espacios)
const WHATSAPP_MSG = encodeURIComponent("Hola, vi el catálogo de VaultShop y me interesa una pieza.");
const INSTAGRAM_URL = "https://instagram.com/vaultshop"; // ← actualiza tu handle
const TIKTOK_URL    = "https://tiktok.com/@vaultshop";   // ← actualiza tu handle

export default function Footer() {
  return (
    <footer className="bg-vault-black border-t border-vault-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16 flex flex-col items-center gap-10">

        {/* Logo */}
        <motion.p
          className="font-serif text-white text-2xl tracking-[0.3em]"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          VAULTSHOP
        </motion.p>

        <div className="w-8 h-px bg-gold" />

        {/* Social links */}
        <motion.div
          className="flex gap-6 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <SocialLink href={INSTAGRAM_URL} label="Instagram">
            <Instagram size={18} />
          </SocialLink>

          {/* TikTok icon (lucide no tiene, usamos SVG inline) */}
          <SocialLink href={TIKTOK_URL} label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
            </svg>
          </SocialLink>

          <SocialLink
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            label="WhatsApp"
            highlight
          >
            <MessageCircle size={18} />
          </SocialLink>
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
          target="_blank"
          rel="noopener noreferrer"
          data-hover
          className="flex items-center gap-3 px-8 py-3 border border-gold/60 text-gold text-[0.7rem] tracking-[0.3em] uppercase hover:bg-gold hover:text-vault-black transition-all duration-400 font-light"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <MessageCircle size={14} />
          Hacer un pedido por WhatsApp
        </motion.a>

        {/* Bottom bar */}
        <div className="w-full pt-8 border-t border-vault-border flex flex-col sm:flex-row justify-between items-center gap-2 text-[0.6rem] text-vault-muted tracking-[0.2em] uppercase">
          <span>© 2025 VaultShop. Todos los derechos reservados.</span>
          <span>Reventa premium · México</span>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  highlight = false,
  children,
}: {
  href: string;
  label: string;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-hover
      className={`p-2.5 border rounded-full transition-all duration-300 ${
        highlight
          ? "border-gold/60 text-gold hover:bg-gold hover:text-vault-black"
          : "border-vault-border text-vault-muted hover:border-white/40 hover:text-white"
      }`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  );
}
