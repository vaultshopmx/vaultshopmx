"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-vault-black/90 backdrop-blur-md border-b border-vault-border"
          : "bg-transparent border-b border-transparent"
      }`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 h-14 flex items-center justify-between">
        <Image
          src="/logo.svg"
          alt="VaultShop logo"
          width={40}
          height={40}
          className="select-none"
          priority
        />

        <div className="flex items-center gap-6 sm:gap-8">
          <NavLink onClick={() => scrollTo("catalogo")}>Catálogo</NavLink>
          <NavLink onClick={() => scrollTo("nosotros")}>Nosotros</NavLink>
          <motion.a
            href="https://wa.me/521XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="hidden sm:flex items-center gap-1.5 text-[0.6rem] tracking-[0.25em] uppercase text-gold border border-gold/40 px-3 py-1.5 hover:bg-gold hover:text-vault-black transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={11} />
            Contacto
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      data-hover
      className="text-[0.65rem] tracking-[0.28em] uppercase text-vault-muted hover:text-white transition-colors duration-300"
    >
      {children}
    </button>
  );
}
