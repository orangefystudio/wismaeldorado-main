import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslations } from "@/lib/translations";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const t = getTranslations(lang);

  const isHome = location.pathname === "/";
  const isTransparent = isHome && !isScrolled && !isOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.rooms, path: "/rooms" },
    { name: t.nav.gallery, path: "/gallery" },
    { name: t.nav.contact, path: "/contact" },
  ];

  const LanguageToggle = ({ compact = false }: { compact?: boolean }) => (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full p-0.5 border transition-colors ${
        isTransparent && !compact
          ? "bg-white/10 border-white/25 text-white"
          : "bg-secondary/80 border-border text-foreground"
      }`}
    >
      {(["id", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all ${
            lang === code
              ? isTransparent && !compact
                ? "bg-white text-foreground shadow-sm"
                : "bg-primary text-primary-foreground shadow-sm"
              : isTransparent && !compact
              ? "text-white/75 hover:text-white"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? "bg-gradient-to-b from-black/50 to-transparent border-b border-white/10"
          : "bg-background/90 backdrop-blur-xl border-b border-border/80 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.08)]"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Brand Monogram & Wordmark */}
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-base tracking-wider border transition-all duration-300 ${
                isTransparent
                  ? "bg-white/10 border-white/30 text-white group-hover:bg-white/20"
                  : "bg-primary text-primary-foreground border-primary group-hover:bg-primary/90"
              }`}
            >
              WE
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-heading font-semibold text-lg md:text-xl tracking-tight transition-colors ${
                  isTransparent ? "text-white" : "text-foreground"
                }`}
              >
                Wisma Eldorado
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.24em] mt-1 transition-colors ${
                  isTransparent ? "text-white/70" : "text-muted-foreground"
                }`}
              >
                Waingapu • Sumba
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide relative py-1.5 transition-colors ${
                  isTransparent
                    ? isActive(link.path)
                      ? "text-white font-medium"
                      : "text-white/75 hover:text-white"
                    : isActive(link.path)
                    ? "text-primary font-medium"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-accent"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Language & CTA */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            <Button
              asChild
              className={`rounded-xl px-5 h-10 font-medium transition-all duration-300 ${
                isTransparent
                  ? "bg-accent hover:bg-accent/90 text-white shadow-lg shadow-black/20"
                  : "bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
              }`}
            >
              <Link to="/booking" className="inline-flex items-center gap-1.5">
                <span>{t.nav.bookNow}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <LanguageToggle />
            <button
              className={`p-2 rounded-full transition-colors ${
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-foreground hover:bg-muted"
              }`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden overflow-hidden border-t border-border/60"
            >
              <div className="py-5 flex flex-col space-y-1.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-xl text-base transition-colors ${
                      isActive(link.path)
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-muted"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-3 px-1">
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-xl h-12"
                  >
                    <Link to="/booking" onClick={() => setIsOpen(false)}>
                      {t.nav.bookMobile}
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navigation;
