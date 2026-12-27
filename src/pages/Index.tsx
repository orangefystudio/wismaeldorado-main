import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  FadeInView,
  StaggerGrid,
  StaggerItem,
  HOTEL_EASE,
} from "@/components/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getTranslations } from "@/lib/translations";
import {
  Snowflake,
  ShowerHead,
  Wifi,
  Tv,
  CarFront,
  UtensilsCrossed,
  Clock,
  Trees,
  MapPin,
  BedDouble,
  CalendarDays,
  PlaneTakeoff,
  Compass,
  Store,
  ArrowRight,
  Check,
  Users,
  ChevronDown,
} from "lucide-react";
import heroImage from "@/assets/hero-guesthouse.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import roomTwin from "@/assets/room-twin.jpg";
import lobbyImage from "@/assets/lobby.jpg";

const roomImages = [roomDeluxe, roomStandard, roomTwin];
const facilityIcons = [
  Snowflake,
  ShowerHead,
  Wifi,
  Tv,
  CarFront,
  UtensilsCrossed,
  Clock,
  Trees,
];
const locationIcons = [Store, PlaneTakeoff, Compass];

const Index = () => {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const { settings } = useSettings();
  const t = getTranslations(lang);

  const [quickCheckIn, setQuickCheckIn] = useState<Date>();
  const [quickCheckOut, setQuickCheckOut] = useState<Date>();
  const [quickRoom, setQuickRoom] = useState("deluxe");
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);

  const activeRoom = t.roomsShowcase.rooms[activeRoomIndex];
  const activeRoomImage = roomImages[activeRoomIndex];

  const handleQuickBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickCheckIn) params.set("checkIn", format(quickCheckIn, "yyyy-MM-dd"));
    if (quickCheckOut) params.set("checkOut", format(quickCheckOut, "yyyy-MM-dd"));
    if (quickRoom) params.set("room", quickRoom);
    navigate(`/booking?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-end pb-12 md:pb-16 pt-28 overflow-hidden">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${settings.hero_image_url || heroImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#161B1F]/85 via-[#161B1F]/45 to-[#161B1F]/30" />
        </motion.div>

        <div className="relative z-10 container mx-auto px-4 md:px-6 w-full">
          <div className="max-w-2xl mb-10 md:mb-12">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: HOTEL_EASE }}
              className="text-sm font-medium text-white/80 mb-3"
            >
              {t.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: HOTEL_EASE }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight leading-[1.12] mb-4"
            >
              {lang === "id" && settings.hero_title ? settings.hero_title : t.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: HOTEL_EASE }}
              className="text-base md:text-lg text-white/85 leading-relaxed mb-7"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: HOTEL_EASE }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white rounded-xl px-7 h-12 font-medium shadow-md"
              >
                <Link to="/booking">{t.hero.ctaPrimary}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/35 rounded-xl px-7 h-12 backdrop-blur-sm"
              >
                <Link to="/rooms">{t.hero.ctaSecondary}</Link>
              </Button>
            </motion.div>
          </div>

          {/* Custom Quick-Booking Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: HOTEL_EASE }}
            onSubmit={handleQuickBooking}
            className="hidden md:grid grid-cols-12 bg-card/95 backdrop-blur-md rounded-2xl shadow-xl border border-border p-3 gap-2 items-center"
          >
            {/* Check-In Popover */}
            <div className="col-span-3 px-3 py-1.5 border-r border-border">
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1">
                <CalendarDays className="w-3.5 h-3.5 text-primary" />
                {t.hero.checkIn}
              </span>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between text-left text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
                  >
                    <span className={!quickCheckIn ? "text-muted-foreground" : ""}>
                      {quickCheckIn
                        ? format(quickCheckIn, "dd MMM yyyy")
                        : t.bookingPage.pickDate}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={quickCheckIn}
                    onSelect={(date) => {
                      setQuickCheckIn(date);
                      if (quickCheckOut && date && quickCheckOut <= date) {
                        setQuickCheckOut(undefined);
                      }
                    }}
                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Check-Out Popover */}
            <div className="col-span-3 px-3 py-1.5 border-r border-border">
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1">
                <CalendarDays className="w-3.5 h-3.5 text-primary" />
                {t.hero.checkOut}
              </span>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between text-left text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
                  >
                    <span className={!quickCheckOut ? "text-muted-foreground" : ""}>
                      {quickCheckOut
                        ? format(quickCheckOut, "dd MMM yyyy")
                        : t.bookingPage.pickDate}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={quickCheckOut}
                    onSelect={setQuickCheckOut}
                    disabled={(date) =>
                      !quickCheckIn
                        ? date <= new Date(new Date().setHours(0, 0, 0, 0))
                        : date <= quickCheckIn
                    }
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Custom Room Select */}
            <div className="col-span-3 px-3 py-1.5">
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1">
                <BedDouble className="w-3.5 h-3.5 text-primary" />
                {t.hero.roomType}
              </span>
              <Select value={quickRoom} onValueChange={setQuickRoom}>
                <SelectTrigger className="h-auto p-0 py-1 border-0 shadow-none bg-transparent text-sm font-medium text-foreground focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deluxe">
                    Double — Rp250{t.hero.perNightShort}
                  </SelectItem>
                  <SelectItem value="standard">
                    {lang === "id" ? "Standar" : "Standard"} — Rp250{t.hero.perNightShort}
                  </SelectItem>
                  <SelectItem value="twin">
                    Twin — Rp250{t.hero.perNightShort}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-3 pl-1">
              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-xl text-sm"
              >
                {t.hero.checkAvailability}
              </Button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeInView direction="right" className="lg:col-span-5">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold tracking-tight leading-snug mb-5">
                {t.about.title}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                {lang === "id" && settings.about_description
                  ? settings.about_description
                  : t.about.p1}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed mb-7">
                {t.about.p2}
              </p>

              <div className="grid grid-cols-3 gap-5 py-5 border-y border-border mb-7">
                <div>
                  <div className="font-heading text-2xl font-bold text-primary">
                    6
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {t.about.metricRooms}
                  </div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-primary">
                    24/7
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {t.about.metricFrontDesk}
                  </div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-primary">
                    250{t.hero.perNightShort}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {t.about.metricPrice}
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors group"
              >
                <span>{t.about.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeInView>

            <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <StaggerItem className="sm:col-span-7">
                <div className="overflow-hidden rounded-2xl h-64 sm:h-[320px] border border-border/60 shadow-sm group">
                  <img
                    src={roomDeluxe}
                    alt="Kamar Double Wisma Eldorado Waingapu"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </StaggerItem>
              <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4">
                <StaggerItem>
                  <div className="overflow-hidden rounded-2xl h-40 sm:h-[152px] border border-border/60 shadow-sm group">
                    <img
                      src={lobbyImage}
                      alt="Lobby Wisma Eldorado"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="overflow-hidden rounded-2xl h-40 sm:h-[152px] border border-border/60 shadow-sm group">
                    <img
                      src={roomStandard}
                      alt="Kamar Standar Wisma Eldorado"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </StaggerItem>
              </div>
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Room Showcase */}
      <section className="py-16 md:py-20 bg-secondary/60 border-y border-border/70">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <FadeInView>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold tracking-tight">
                {t.roomsShowcase.title}
              </h2>
            </FadeInView>

            <div className="inline-flex p-1 rounded-xl bg-background border border-border self-start">
              {t.roomsShowcase.rooms.map((room, index) => (
                <button
                  key={room.id}
                  onClick={() => setActiveRoomIndex(index)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                    activeRoomIndex === index
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {room.name}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${activeRoom.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: HOTEL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-2 bg-card rounded-2xl overflow-hidden border border-border shadow-sm"
            >
              <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[380px] overflow-hidden group">
                <img
                  src={activeRoomImage}
                  alt={`${activeRoom.name} Wisma Eldorado Waingapu`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="w-4 h-4 text-primary" />
                      {activeRoom.bed}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-primary" />
                      {activeRoom.capacity}
                    </span>
                  </div>

                  <h3 className="text-2xl font-heading font-bold mb-2">
                    {activeRoom.name}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                    {activeRoom.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {activeRoom.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-foreground/85"
                      >
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-border flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-muted-foreground block">
                      {t.roomsShowcase.rateLabel}
                    </span>
                    <span className="text-2xl font-heading font-bold text-primary">
                      Rp{activeRoom.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Button asChild variant="outline" className="rounded-xl px-5 h-11">
                      <Link to="/rooms">{t.roomsShowcase.detailBtn}</Link>
                    </Button>
                    <Button
                      asChild
                      className="bg-accent hover:bg-accent/90 text-white rounded-xl px-6 h-11"
                    >
                      <Link to={`/booking?room=${activeRoom.id}`}>
                        {t.roomsShowcase.bookBtn}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <FadeInView className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold tracking-tight mb-2">
                {t.facilities.title}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t.facilities.subtitle}
              </p>
            </div>
            <Button asChild variant="outline" className="rounded-xl px-5 h-11 self-start">
              <Link to="/gallery">{t.facilities.cta}</Link>
            </Button>
          </FadeInView>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.facilities.items.map((facility, idx) => {
              const Icon = facilityIcons[idx];
              return (
                <StaggerItem key={facility.title}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: HOTEL_EASE }}
                    className="group p-6 rounded-2xl bg-card border border-border/80 h-full shadow-sm hover:shadow-md hover:border-primary/35 transition-all duration-300"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-semibold text-base mb-1.5">
                      {facility.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {facility.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 md:py-20 bg-secondary/50 border-t border-border/70">
        <div className="container mx-auto px-4 md:px-6">
          <FadeInView className="max-w-2xl mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold tracking-tight mb-2">
              {t.location.title}
            </h2>
            <p className="text-base text-muted-foreground">
              {lang === "id" && settings.contact_address
                ? settings.contact_address
                : t.location.subtitle}
            </p>
          </FadeInView>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.location.items.map((loc, idx) => {
              const Icon = locationIcons[idx];
              return (
                <StaggerItem key={loc.title}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: HOTEL_EASE }}
                    className="group p-6 bg-card rounded-2xl border border-border/80 h-full shadow-sm hover:shadow-md hover:border-primary/35 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-secondary text-primary">
                        {loc.distance}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-semibold mb-2">
                      {loc.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {loc.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* FAQ Section for Guests & Search Engines */}
      <section className="py-16 md:py-20 bg-background border-t border-border/70">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <FadeInView className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold tracking-tight mb-2">
              {t.faq.title}
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              {t.faq.subtitle}
            </p>
          </FadeInView>

          <FadeInView>
            <Accordion type="single" collapsible className="space-y-3">
              {t.faq.items.map((item, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="bg-card border border-border/80 rounded-2xl px-5 shadow-sm"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-sm md:text-base hover:no-underline py-4">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeInView>
        </div>
      </section>

      {/* Simple Calm CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <FadeInView className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-4xl font-heading font-bold tracking-tight mb-3">
              {t.cta.title}
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              {t.cta.subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3.5 flex-shrink-0">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white rounded-xl px-7 h-12 font-medium"
            >
              <Link to="/booking">{t.cta.primary}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 hover:bg-white/20 text-white border-white/30 rounded-xl px-7 h-12"
            >
              <Link to="/contact">
                <MapPin className="w-4 h-4 mr-2" />
                {t.cta.secondary}
              </Link>
            </Button>
          </div>
        </FadeInView>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
