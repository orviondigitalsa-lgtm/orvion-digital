"use client";

import Link from "next/link";
import Container from "./Container";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 py-5">
      <Container>
        <div className="flex h-20 items-center justify-between rounded-full border border-white/10 bg-black/40 px-8 backdrop-blur-xl">

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F2D675] font-black text-black transition duration-300 group-hover:rotate-12">
              O
            </div>

            <div>
              <h2 className="text-xl font-black tracking-wider">
                ORVION
              </h2>

              <p className="-mt-1 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">
                DIGITAL
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="text-sm font-medium text-gray-300 transition hover:text-[#D4AF37]"
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <button className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2D675] px-6 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,.35)]">
            Free Audit
          </button>

        </div>
      </Container>
    </header>
  );
}