import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FadeInView } from "@/components/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getTranslations } from "@/lib/translations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, ShieldCheck, Wallet, Banknote, QrCode, MessageCircle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { sanitizeInput, sanitizePhone, isValidEmail } from "@/lib/security";
import { gasClient } from "@/lib/gasClient";
import { toast } from "sonner";

const Booking = () => {
  const { lang } = useLanguage();
  const { settings } = useSettings();
  const t = getTranslations(lang);
  const [searchParams] = useSearchParams();
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [roomType, setRoomType] = useState("");
  const [lastSubmitAt, setLastSubmitAt] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  useEffect(() => {
    const roomParam = searchParams.get("room");
    const checkInParam = searchParams.get("checkIn");
    const checkOutParam = searchParams.get("checkOut");

    if (roomParam && ["deluxe", "standard", "twin"].includes(roomParam)) {
      setRoomType(roomParam);
    }
    if (checkInParam) {
      const parsedIn = new Date(checkInParam);
      if (!isNaN(parsedIn.getTime())) setCheckIn(parsedIn);
    }
    if (checkOutParam) {
      const parsedOut = new Date(checkOutParam);
      if (!isNaN(parsedOut.getTime())) setCheckOut(parsedOut);
    }
  }, [searchParams]);

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const diff = checkOut.getTime() - checkIn.getTime();
      return Math.ceil(diff / (1000 * 3600 * 24));
    }
    return 0;
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    const pricePerNight = 250000;
    return nights * pricePerNight;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const now = Date.now();
    if (now - lastSubmitAt < 5000) {
      toast.error(
        lang === "id"
          ? "Mohon tunggu beberapa detik sebelum mengirim ulang."
          : "Please wait a few seconds before submitting again."
      );
      return;
    }

    const cleanName = sanitizeInput(formData.name, 100);
    const cleanEmail = sanitizeInput(formData.email, 120).toLowerCase();
    const cleanPhone = sanitizePhone(formData.phone);

    if (!cleanName || cleanName.length < 2 || !cleanEmail || !cleanPhone || !checkIn || !checkOut || !roomType) {
      toast.error(t.bookingPage.toastMissing);
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      toast.error(
        lang === "id" ? "Format email tidak valid" : "Invalid email format"
      );
      return;
    }

    if (cleanPhone.replace(/\D/g, "").length < 8) {
      toast.error(
        lang === "id"
          ? "Nomor telepon minimal 8 digit"
          : "Phone number must be at least 8 digits"
      );
      return;
    }

    if (checkOut <= checkIn) {
      toast.error(t.bookingPage.toastDateError);
      return;
    }

    setLastSubmitAt(now);

    const roomLabel =
      roomType === "deluxe"
        ? "Double"
        : roomType === "standard"
        ? lang === "id"
          ? "Standar"
          : "Standard"
        : "Twin";
    const nights = calculateNights();
    const totalNumber = calculateTotal();
    const total = totalNumber.toLocaleString("id-ID");
    const checkInText = format(checkIn, "dd MMM yyyy");
    const checkOutText = format(checkOut, "dd MMM yyyy");
    const cleanNotes = sanitizeInput(formData.notes, 400);

    const nowIso = new Date().toISOString();
    void gasClient.saveBooking(
      {
        id: `bk-${Date.now()}`,
        created_at: nowIso,
        updated_at: nowIso,
        guest_name: cleanName,
        guest_email: cleanEmail,
        guest_phone: cleanPhone,
        check_in: format(checkIn, "yyyy-MM-dd"),
        check_out: format(checkOut, "yyyy-MM-dd"),
        room_id: roomLabel,
        total_price: totalNumber,
        status: "pending",
        payment_status: "pending",
        notes: cleanNotes,
      },
      cleanName
    );

    const waMessage =
      lang === "id"
        ? [
            "Halo Wisma Eldorado Waingapu, saya ingin memesan kamar:",
            "",
            `• Nama: ${cleanName}`,
            `• No. Telepon: ${cleanPhone}`,
            `• Email: ${cleanEmail}`,
            `• Tipe Kamar: ${roomLabel}`,
            `• Check-In: ${checkInText}`,
            `• Check-Out: ${checkOutText}`,
            `• Lama Menginap: ${nights} malam`,
            `• Estimasi Total: Rp${total}`,
            cleanNotes ? `• Catatan: ${cleanNotes}` : "",
            "",
            "Mohon konfirmasi ketersediaan kamarnya. Terima kasih.",
          ]
            .filter(Boolean)
            .join("\n")
        : [
            "Hello Wisma Eldorado Waingapu, I would like to book a room:",
            "",
            `• Name: ${cleanName}`,
            `• Phone: ${cleanPhone}`,
            `• Email: ${cleanEmail}`,
            `• Room Type: ${roomLabel}`,
            `• Check-In: ${checkInText}`,
            `• Check-Out: ${checkOutText}`,
            `• Stay Duration: ${nights} night(s)`,
            `• Estimated Total: Rp${total}`,
            cleanNotes ? `• Notes: ${cleanNotes}` : "",
            "",
            "Please confirm room availability. Thank you.",
          ]
            .filter(Boolean)
            .join("\n");

    const waNumber = (settings.whatsapp_number || "6281234567890").replace(/\D/g, "");
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    toast.success(
      lang === "id"
        ? "Mengarahkan ke WhatsApp untuk konfirmasi pemesanan..."
        : "Redirecting to WhatsApp to confirm your booking..."
    );

    setFormData({ name: "", email: "", phone: "", notes: "" });
    setCheckIn(undefined);
    setCheckOut(undefined);
    setRoomType("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Page Header */}
      <section className="pt-28 pb-10 bg-secondary/50 border-b border-border/70">
        <FadeInView className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight mb-3">
            {t.bookingPage.title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.bookingPage.subtitle}
          </p>
        </FadeInView>
      </section>

      {/* Booking Form */}
      <section className="py-14">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form */}
              <FadeInView className="lg:col-span-2">
              <Card className="border border-border/80 shadow-sm rounded-2xl">
                <CardContent className="p-6 sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">{t.bookingPage.fullName}</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          className="mt-2 h-11 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">{t.bookingPage.email}</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                          className="mt-2 h-11 rounded-xl"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="phone">{t.bookingPage.phone}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                        className="mt-2 h-11 rounded-xl"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label>{t.bookingPage.checkIn}</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal mt-2",
                                !checkIn && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {checkIn ? format(checkIn, "PPP") : t.bookingPage.pickDate}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={checkIn}
                              onSelect={setCheckIn}
                              disabled={(date) => date < new Date()}
                              initialFocus
                              className="pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div>
                        <Label>{t.bookingPage.checkOut}</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal mt-2",
                                !checkOut && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {checkOut ? format(checkOut, "PPP") : t.bookingPage.pickDate}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={checkOut}
                              onSelect={setCheckOut}
                              disabled={(date) => !checkIn || date <= checkIn}
                              initialFocus
                              className="pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="roomType">{t.bookingPage.roomType}</Label>
                      <Select value={roomType} onValueChange={setRoomType}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder={t.bookingPage.pickRoom} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="deluxe">Double</SelectItem>
                          <SelectItem value="standard">
                            {lang === "id" ? "Standar" : "Standard"}
                          </SelectItem>
                          <SelectItem value="twin">Twin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="notes">{t.bookingPage.notes}</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        rows={4}
                        className="mt-2"
                        placeholder={t.bookingPage.notesPlaceholder}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-accent hover:bg-accent/90 text-white rounded-xl h-12 font-medium"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      {lang === "id" ? "Pesan via WhatsApp" : "Book via WhatsApp"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
              </FadeInView>

              {/* Summary */}
              <FadeInView delay={0.1} className="space-y-6">
                <Card className="border-0 bg-primary text-primary-foreground shadow-lg sticky top-24 rounded-2xl">
                  <CardContent className="p-7">
                    <h3 className="text-xl font-heading font-bold mb-6">
                      {t.bookingPage.summaryTitle}
                    </h3>

                    <div className="space-y-4 mb-6 pb-6 border-b border-white/15">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">{t.hero.roomType}</span>
                        <span className="font-semibold">
                          {roomType === "deluxe"
                            ? "Double"
                            : roomType === "standard"
                            ? lang === "id"
                              ? "Standar"
                              : "Standard"
                            : roomType === "twin"
                            ? "Twin"
                            : "-"}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">{t.hero.checkIn}</span>
                        <span className="font-semibold">
                          {checkIn ? format(checkIn, "dd MMM yyyy") : "-"}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">{t.hero.checkOut}</span>
                        <span className="font-semibold">
                          {checkOut ? format(checkOut, "dd MMM yyyy") : "-"}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">{t.bookingPage.nightsLabel}</span>
                        <span className="font-semibold">
                          {calculateNights() || "-"} {t.bookingPage.nightUnit}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">{t.bookingPage.ratePerNight}</span>
                        <span>Rp250.000</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">{t.bookingPage.subtotal}</span>
                        <span>
                          {calculateTotal()
                            ? `Rp${calculateTotal().toLocaleString("id-ID")}`
                            : "-"}
                        </span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/15">
                      <div className="flex justify-between items-center">
                        <span className="text-base font-heading font-semibold">
                          {t.bookingPage.total}
                        </span>
                        <span className="text-2xl font-heading font-semibold text-accent">
                          {calculateTotal()
                            ? `Rp${calculateTotal().toLocaleString("id-ID")}`
                            : "-"}
                        </span>
                      </div>
                    </div>

                    {/* Easy Payment Options */}
                    <div className="mt-6 pt-5 border-t border-white/15 space-y-2.5">
                      <p className="text-xs font-semibold text-white/90 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-accent" />
                        <span>
                          {lang === "id"
                            ? "Pembayaran Mudah & Aman"
                            : "Easy & Secure Payment"}
                        </span>
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-[11px] text-white/80">
                        <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
                          <Banknote className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                          <span>{lang === "id" ? "Tunai" : "Cash"}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
                          <Wallet className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                          <span>Transfer</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
                          <QrCode className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                          <span>QRIS</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeInView>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Booking;
