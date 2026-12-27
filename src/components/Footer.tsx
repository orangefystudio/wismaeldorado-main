import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, ArrowUpRight } from "lucide-react";
import { WismaFooterLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getTranslations } from "@/lib/translations";

const Footer = () => {
  const { lang } = useLanguage();
  const { settings } = useSettings();
  const t = getTranslations(lang);
  const waNumber = (settings.whatsapp_number || "6281234567890").replace(/\D/g, "");

  return (
    <footer className="bg-[#0B1B2E] text-[#EAE6DF] pt-16 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <WismaFooterLogo className="mb-5" />
            <p className="text-sm text-white/65 max-w-sm leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/15 hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/15 hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/15 hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-5">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-3">
              {t.footer.links.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/70 hover:text-white inline-flex items-center gap-1 transition-colors group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-5">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                <span className="text-sm text-white/70 leading-relaxed">
                  {settings.contact_address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href={`tel:${settings.contact_phone.replace(/\s+/g, "")}`}
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {settings.contact_phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {settings.contact_email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} Wisma Eldorado Waingapu. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
            <span>{t.footer.policy}</span>
            <span>
              Website by{" "}
              <a
                href="https://www.nordrastudios.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-accent font-medium transition-colors"
              >
                NORDRA STUDIOS
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
