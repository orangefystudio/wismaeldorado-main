import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  FadeInView,
  StaggerGrid,
  StaggerItem,
  HOTEL_EASE,
} from "@/components/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslations } from "@/lib/translations";
import {
  AirVent,
  Bath,
  Wifi,
  Tv,
  ParkingCircle,
  Droplet,
  BedDouble,
  ArrowUpRight,
} from "lucide-react";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import roomTwin from "@/assets/room-twin.jpg";

const imageById: Record<string, string> = {
  deluxe: roomDeluxe,
  standard: roomStandard,
  twin: roomTwin,
};

const featureIcons = [AirVent, Bath, Wifi, Tv, Droplet, ParkingCircle];
const standardIcons = [AirVent, Bath, Wifi, Tv];

const Rooms = () => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const [filter, setFilter] = useState<string>("all");

  const filteredRooms =
    filter === "all"
      ? t.roomsPage.cards
      : t.roomsPage.cards.filter((r) => r.id === filter);

  const filterTabs = [
    { key: "all", label: t.roomsPage.filterAll },
    { key: "deluxe", label: lang === "id" ? "Double" : "Double" },
    { key: "standard", label: lang === "id" ? "Standar" : "Standard" },
    { key: "twin", label: "Twin" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Page Header */}
      <section className="pt-28 pb-10 bg-secondary/50 border-b border-border/70">
        <FadeInView className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight mb-3">
            {t.roomsPage.title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.roomsPage.subtitle}
          </p>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-xl bg-background border border-border mt-7">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  filter === tab.key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeInView>
      </section>

      {/* Rooms Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredRooms.map((room) => (
                <motion.div
                  layout
                  key={room.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: HOTEL_EASE }}
                >
                  <Card className="group overflow-hidden border border-border/80 bg-card shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl h-full flex flex-col">
                    <div className="relative overflow-hidden">
                      <img
                        src={imageById[room.id]}
                        alt={`${room.name} - Wisma Eldorado Waingapu`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-lg text-xs font-medium shadow-sm">
                        {room.type}
                      </div>
                    </div>
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h2 className="text-xl font-heading font-bold tracking-tight">
                          {room.name}
                        </h2>
                        <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5 text-primary" />
                          {room.bed}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                        {room.description}
                      </p>

                      <div className="grid grid-cols-3 gap-2 mb-6 pb-6 border-b border-border/70">
                        {t.roomsPage.features.map((label, idx) => {
                          const Icon = featureIcons[idx];
                          return (
                            <div
                              key={label}
                              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-secondary/70 text-foreground/80"
                            >
                              <Icon className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                              <span className="text-[11px] font-medium truncate">
                                {label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-auto flex items-end justify-between">
                        <div>
                          <span className="text-xs text-muted-foreground block">
                            {t.roomsPage.rateLabel}
                          </span>
                          <span className="text-2xl font-heading font-semibold text-primary">
                            Rp250.000
                          </span>
                        </div>
                        <Button
                          asChild
                          className="bg-accent hover:bg-accent/90 text-white rounded-xl px-5 h-11 font-medium"
                        >
                          <Link
                            to={`/booking?room=${room.id}`}
                            className="inline-flex items-center gap-1"
                          >
                            <span>{t.roomsPage.bookBtn}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Standards Strip */}
      <section className="py-16 bg-secondary/40 border-t border-border/70">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <FadeInView className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold">
              {t.roomsPage.standardsTitle}
            </h2>
          </FadeInView>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.roomsPage.standards.map((item, idx) => {
              const Icon = standardIcons[idx];
              return (
                <StaggerItem key={item.title}>
                  <div className="flex items-start gap-4 p-5 bg-card rounded-2xl border border-border/70">
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="py-14 bg-primary text-primary-foreground">
        <FadeInView className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
              {t.cta.title}
            </h2>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              {t.cta.subtitle}
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white rounded-xl px-7 h-12 flex-shrink-0"
          >
            <Link to="/booking">{t.cta.primary}</Link>
          </Button>
        </FadeInView>
      </section>

      <Footer />
    </div>
  );
};

export default Rooms;
