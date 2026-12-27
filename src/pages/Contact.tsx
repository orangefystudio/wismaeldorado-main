import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { FadeInView } from "@/components/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getTranslations } from "@/lib/translations";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  MessageCircle,
  Star,
  CalendarClock,
} from "lucide-react";

const Contact = () => {
  const { lang } = useLanguage();
  const { settings } = useSettings();
  const t = getTranslations(lang);
  const waNumber = (settings.whatsapp_number || "6281234567890").replace(/\D/g, "");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Page Header */}
      <section className="pt-28 pb-10 bg-secondary/50 border-b border-border/70">
        <FadeInView className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight mb-3">
            {t.contactPage.title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.contactPage.subtitle}
          </p>
        </FadeInView>
      </section>

      {/* Split Contact & Interactive Map */}
      <section className="py-14 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Structured Contact Panel */}
            <FadeInView className="lg:col-span-5 bg-card border border-border/80 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-border">
                  <div>
                    <h2 className="text-lg font-brand font-medium tracking-[0.06em] uppercase">
                      Wisma Eldorado
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {t.contactPage.infoTitle}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                    <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                    <span className="font-semibold">4.0</span>
                    <span className="text-muted-foreground">
                      ({t.contactPage.ratingLabel})
                    </span>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-0.5">
                        {t.contactPage.addressTitle}
                      </p>
                      <p className="text-sm text-foreground leading-relaxed">
                        {settings.contact_address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-0.5">
                        {t.contactPage.phoneTitle}
                      </p>
                      <a
                        href={`tel:${settings.contact_phone.replace(/\s+/g, "")}`}
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {settings.contact_phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-0.5">
                        {t.contactPage.emailTitle}
                      </p>
                      <a
                        href={`mailto:${settings.contact_email}`}
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {settings.contact_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-0.5">
                        {t.contactPage.hoursTitle}
                      </p>
                      <p className="text-sm text-foreground">
                        {t.contactPage.hoursValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                      <CalendarClock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-0.5">
                        {t.contactPage.checkInOutLabel}
                      </p>
                      <p className="text-sm text-foreground">
                        {t.contactPage.checkInOutValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 mt-7 border-t border-border">
                <Button
                  asChild
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-11 font-medium"
                >
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {t.contactPage.chatWhatsapp}
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl h-11 font-medium"
                >
                  <a
                    href="https://maps.google.com/?cid=4559729279911849602"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {t.contactPage.openMaps}
                  </a>
                </Button>
              </div>
            </FadeInView>

            {/* Right: Map Card */}
            <FadeInView
              delay={0.1}
              className="lg:col-span-7 bg-card border border-border/80 rounded-2xl shadow-sm overflow-hidden flex flex-col"
            >
              <div className="px-6 py-4 border-b border-border/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-heading font-bold text-foreground">
                      {t.contactPage.mapTitle}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {settings.contact_address}
                    </p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?cid=4559729279911849602"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-accent transition-colors px-3 py-1.5 rounded-lg bg-secondary/70 hover:bg-secondary"
                >
                  <span>{t.contactPage.openMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-3 flex-1 min-h-[380px] lg:min-h-[450px]">
                <div className="w-full h-full rounded-xl overflow-hidden border border-border/60 bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3933.2185031340996!2d120.24790859999999!3d-9.6623627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2c4c9ca636590579%3A0x3f47699f2117ee82!2sWisma%20Eldorado!5e0!3m2!1sid!2sid!4v1760955109853!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: "380px" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Wisma Eldorado Waingapu Map"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="py-14 bg-primary text-primary-foreground">
        <FadeInView className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
              {t.contactPage.ctaTitle}
            </h2>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              {t.contactPage.ctaSubtitle}
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white rounded-xl px-7 h-12 flex-shrink-0"
          >
            <Link to="/booking">{t.contactPage.ctaBtn}</Link>
          </Button>
        </FadeInView>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
