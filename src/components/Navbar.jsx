import { useState } from "react";
import logoImg from "../assets/senada-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false); // State untuk dropdown "Tentang"

  const toggleAbout = (e) => {
    e.preventDefault();
    setIsAboutOpen(!isAboutOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-surface/80 backdrop-blur-xl z-50 shadow-md">
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        {/* Logo Section */}
        <div className="text-2xl font-bold text-tertiary tracking-tighter font-headline flex items-center">
          <img
            src={logoImg}
            alt="SENADA Logo"
            className="h-6 w-6 inline-block mr-2"
          />
          <span>SENADA</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 font-semibold text-sm font-headline">
          <a className="text-primary border-b-2 border-secondary pb-1" href="/">
            Beranda
          </a>
          <a
            className="text-on-surface-variant hover:text-secondary transition-colors"
            href="/articles"
          >
            Artikel
          </a>
          <a
            className="text-on-surface-variant hover:text-secondary transition-colors"
            href="/activities"
          >
            Aktivitas
          </a>

          {/* Dropdown Tentang - Desktop */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-on-surface-variant hover:text-secondary transition-colors focus:outline-none py-1">
              Tentang
              <span className="material-symbols-outlined text-sm leading-none transition-transform group-hover:rotate-180">
                expand_more
              </span>
            </button>

            {/* Dropdown Menu Overlay */}
            <div className="absolute left-0 mt-2 w-48 bg-surface-container rounded-lg editorial-shadow border border-outline-variant/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden">
              <div className="py-2">
                <a
                  className="block px-6 py-3 text-sm text-on-surface-variant hover:bg-surface-bright hover:text-secondary transition-colors"
                  href="/about/structure"
                >
                  Struktur
                </a>
                <a
                  className="block px-6 py-3 text-sm text-on-surface-variant hover:bg-surface-bright hover:text-secondary transition-colors"
                  href="/about/contact"
                >
                  Hubungi Kami
                </a>
                <a
                  className="block px-6 py-3 text-sm text-on-surface-variant hover:bg-surface-bright hover:text-secondary transition-colors"
                  href="/about/gallery"
                >
                  Galeri
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <button className="bg-primary text-white px-6 py-2.5 rounded-full font-headline font-semibold hover:bg-primary-container transition-all">
            Join Now
          </button>
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden text-primary p-2 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {isOpen ? "close" : "menu"}
          </span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-surface border-t border-outline-variant/20 transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col p-6 gap-4 font-semibold shadow-xl">
          <a className="text-primary" href="/" onClick={() => setIsOpen(false)}>
            Beranda
          </a>
          <a
            className="text-on-surface-variant"
            href="/articles"
            onClick={() => setIsOpen(false)}
          >
            Artikel
          </a>
          <a
            className="text-on-surface-variant"
            href="/activities"
            onClick={() => setIsOpen(false)}
          >
            Aktivitas
          </a>

          {/* Tentang Mobile Accordion */}
          <div className="flex flex-col gap-2">
            <button
              onClick={toggleAbout}
              className="flex justify-between items-center text-on-surface-variant"
            >
              Tentang
              <span
                className={`material-symbols-outlined transition-transform ${isAboutOpen ? "rotate-180" : ""}`}
              >
                expand_more
              </span>
            </button>
            <div
              className={`flex flex-col gap-4 pl-4 overflow-hidden transition-all duration-300 ${isAboutOpen ? "max-h-40 py-2" : "max-h-0"}`}
            >
              <a
                href="/about/structure"
                className="text-sm text-on-surface-variant/80"
                onClick={() => setIsOpen(false)}
              >
                Struktur
              </a>
              <a
                href="/about/contact"
                className="text-sm text-on-surface-variant/80"
                onClick={() => setIsOpen(false)}
              >
                Hubungi Kami
              </a>
              <a
                href="/about/gallery"
                className="text-sm text-on-surface-variant/80"
                onClick={() => setIsOpen(false)}
              >
                Galeri
              </a>
            </div>
          </div>

          <button className="bg-primary text-white px-6 py-3 rounded-full font-headline font-semibold w-full mt-2">
            Join Now
          </button>
        </div>
      </div>
    </header>
  );
}
