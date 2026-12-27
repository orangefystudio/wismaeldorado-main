import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  LayoutDashboard,
  Calendar,
  Bed,
  Settings,
  BarChart3,
  LogOut,
  Menu,
  X,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  Shield,
  ShieldCheck,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  Database,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";
import { WismaEmblem } from "@/components/BrandLogo";
import { HOTEL_EASE } from "@/components/MotionPrimitives";
import { gasClient, type BookingRecord, type RoomRecord } from "@/lib/gasClient";
import BookingManagement from "./BookingManagement";
import RoomManagement from "./RoomManagement";
import SettingsManagement from "./SettingsManagement";
import FinancialReports from "./FinancialReports";
import AuditLog from "./AuditLog";
import DataProtection from "./DataProtection";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, adminUser, loading, signOut } = useAdminAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user || !adminUser) {
    return <Navigate to="/admin" replace />;
  }

  const handleSignOut = async () => {
    await signOut();
    toast.success("Logout berhasil");
  };

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "bookings", label: "Pemesanan", icon: Calendar },
    { id: "rooms", label: "Kamar", icon: Bed },
    { id: "reports", label: "Laporan", icon: BarChart3 },
    { id: "audit", label: "Audit Log", icon: Shield },
    { id: "protection", label: "Keamanan", icon: ShieldCheck },
    { id: "settings", label: "Pengaturan", icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardOverview
            adminName={adminUser.name}
            onNavigate={setActiveTab}
          />
        );
      case "bookings":
        return <BookingManagement />;
      case "rooms":
        return <RoomManagement />;
      case "reports":
        return <FinancialReports />;
      case "audit":
        return <AuditLog />;
      case "protection":
        return <DataProtection />;
      case "settings":
        return <SettingsManagement />;
      default:
        return (
          <DashboardOverview
            adminName={adminUser.name}
            onNavigate={setActiveTab}
          />
        );
    }
  };

  return (
    <TooltipProvider delayDuration={80}>
      <div className="min-h-screen bg-secondary/35">
        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Midnight Navy Collapsible Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 bg-[#0B1B2E] text-white border-r border-white/10 transform transition-all duration-300 ease-in-out flex flex-col ${
            sidebarCollapsed ? "lg:w-[76px]" : "lg:w-64"
          } w-64 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        >
          {/* Sidebar Header — exact h-16 (64px) flush with top navbar */}
          <div
            className={`flex items-center border-b border-white/10 flex-shrink-0 h-16 box-border ${
              sidebarCollapsed ? "justify-center px-3" : "justify-between px-5"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <WismaEmblem className="w-8 h-9 flex-shrink-0" />
              {!sidebarCollapsed && (
                <div className="leading-none truncate">
                  <span className="font-brand font-medium text-sm tracking-[0.08em] uppercase block">
                    Wisma Eldorado
                  </span>
                  <span className="text-[10px] tracking-[0.18em] uppercase text-[#C59B33] mt-1 block">
                    Admin Panel
                  </span>
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-white hover:bg-white/10"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Navigation Items with Animated Active Indicator & Rich Hover Tooltips */}
          <div className="p-3 flex-1 overflow-y-auto overflow-x-hidden">
            {!sidebarCollapsed && (
              <p className="px-3 pt-1 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                Menu Utama
              </p>
            )}
            <nav className="space-y-1.5">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                const buttonEl = (
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full relative group flex items-center rounded-xl text-sm font-medium transition-colors duration-200 ${
                      sidebarCollapsed
                        ? "justify-center h-11 px-2"
                        : "gap-3 h-11 px-3.5"
                    } ${
                      isActive
                        ? "text-white"
                        : "text-white/65 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="admin-sidebar-active-bg"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-white/10 border border-white/10 shadow-sm"
                      />
                    )}
                    {isActive && !sidebarCollapsed && (
                      <motion.span
                        layoutId="admin-sidebar-active-bar"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-[#C59B33]"
                      />
                    )}
                    <Icon
                      className={`relative z-10 w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? "text-[#C59B33]" : "group-hover:text-[#C59B33]"
                      }`}
                    />
                    {!sidebarCollapsed && (
                      <span className="relative z-10 truncate">{item.label}</span>
                    )}
                  </button>
                );

                if (sidebarCollapsed) {
                  return (
                    <Tooltip key={item.id}>
                      <TooltipTrigger asChild>{buttonEl}</TooltipTrigger>
                      <TooltipContent
                        side="right"
                        sideOffset={12}
                        className="bg-[#0B1B2E] text-white border border-[#C59B33]/40 shadow-xl px-3 py-1.5 rounded-lg text-xs font-medium"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C59B33]" />
                          <span>{item.label}</span>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  );
                }

                return <div key={item.id}>{buttonEl}</div>;
              })}
            </nav>
          </div>

          {/* Admin Info & Logout */}
          <div className="flex-shrink-0 border-t border-white/10 p-3 space-y-2.5">
            {!sidebarCollapsed && (
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <p className="text-sm font-medium text-white truncate">
                  {adminUser.name}
                </p>
                <p className="text-xs text-white/55 truncate">{adminUser.email}</p>
                <span className="inline-block text-[10px] uppercase tracking-wider text-[#C59B33] font-semibold mt-1">
                  {adminUser.role}
                </span>
              </div>
            )}

            {sidebarCollapsed ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent border-white/15 text-white/85 hover:bg-white/10 hover:text-white rounded-xl h-10 px-0 justify-center"
                    onClick={handleSignOut}
                  >
                    <LogOut className="w-4 h-4 flex-shrink-0" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  sideOffset={12}
                  className="bg-[#0B1B2E] text-white border border-[#C59B33]/40 shadow-xl px-3 py-1.5 rounded-lg text-xs font-medium"
                >
                  Logout ({adminUser.name})
                </TooltipContent>
              </Tooltip>
            ) : (
              <Button
                variant="outline"
                className="w-full bg-transparent border-white/15 text-white/85 hover:bg-white/10 hover:text-white rounded-xl h-10"
                onClick={handleSignOut}
              >
                <LogOut className="w-4 h-4 flex-shrink-0" />
                <span className="ml-2">Logout</span>
              </Button>
            )}
          </div>
        </aside>

        {/* Main content */}
        <div
          className={`transition-all duration-300 ${
            sidebarCollapsed ? "lg:ml-[76px]" : "lg:ml-64"
          }`}
        >
        {/* Top Bar — exact h-16 (64px) flush with sidebar header */}
        <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-md border-b border-border px-4 h-16 box-border lg:px-8 flex items-center justify-between gap-3 pt-[env(safe-area-inset-top)]">
            <div className="flex items-center gap-3">
              {/* Mobile Sidebar Toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden h-9 w-9 p-0 rounded-xl"
                onClick={() => setSidebarOpen(true)}
                aria-label="Buka sidebar"
              >
                <Menu className="w-5 h-5" />
              </Button>

              {/* Desktop Minimalist Open/Close Sidebar Toggle with Styled Tooltip */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden lg:inline-flex h-9 w-9 p-0 rounded-xl border border-border/70 text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors"
                    onClick={() => setSidebarCollapsed((prev) => !prev)}
                    aria-label={sidebarCollapsed ? "Buka sidebar" : "Tutup sidebar"}
                  >
                    {sidebarCollapsed ? (
                      <PanelLeftOpen className="w-4 h-4" />
                    ) : (
                      <PanelLeftClose className="w-4 h-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  className="bg-[#0B1B2E] text-white border border-[#C59B33]/35 text-xs font-medium rounded-lg px-2.5 py-1"
                >
                  {sidebarCollapsed ? "Buka Sidebar" : "Tutup Sidebar"}
                </TooltipContent>
              </Tooltip>

              <div className="flex items-center gap-2 text-sm">
                <span className="hidden sm:inline text-muted-foreground">
                  Admin Panel
                </span>
                <span className="hidden sm:inline text-muted-foreground/50">/</span>
                <h1 className="text-base md:text-lg font-heading font-bold tracking-tight text-foreground">
                  {sidebarItems.find((item) => item.id === activeTab)?.label ||
                    "Dashboard"}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-3 h-9 rounded-xl bg-secondary text-muted-foreground">
                <Database className="w-3.5 h-3.5 text-primary" />
                {gasClient.isConnected() ? "Google Sheets" : "Penyimpanan Lokal"}
              </span>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-xl h-9 px-3.5 text-xs font-medium"
              >
                <Link to="/">
                  <span>Lihat Website</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </Button>
            </div>
          </header>

          {/* Animated Tab Content (extra bottom padding on phone/tablet for bottom app bar) */}
          <main className="p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: HOTEL_EASE }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* Phone & Tablet Bottom App Navigation Bar (App Mode) */}
        <nav
          aria-label="Mobile dashboard navigation"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border shadow-[0_-4px_20px_-6px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]"
        >
          <div className="grid grid-cols-5 h-16 max-w-xl mx-auto px-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "bookings", label: "Pesanan", icon: Calendar },
              { id: "rooms", label: "Kamar", icon: Bed },
              { id: "reports", label: "Laporan", icon: BarChart3 },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${isActive ? "text-[#C59B33]" : ""}`}
                  />
                  <span className="truncate max-w-full px-1">{item.label}</span>
                </button>
              );
            })}
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Menu className="w-5 h-5" />
              <span>Lainnya</span>
            </button>
          </div>
        </nav>
      </div>
    </TooltipProvider>
  );
};

const DashboardOverview = ({
  adminName,
  onNavigate,
}: {
  adminName: string;
  onNavigate: (tab: string) => void;
}) => {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [rooms, setRooms] = useState<RoomRecord[]>([]);

  useEffect(() => {
    Promise.all([gasClient.getBookings(), gasClient.getRooms()]).then(
      ([b, r]) => {
        setBookings(b);
        setRooms(r);
      }
    );
  }, []);

  const totalRooms = rooms.length || 6;
  const availableRooms = rooms.filter((r) => r.is_available).length;
  const occupiedRooms = Math.max(0, totalRooms - availableRooms);
  const occupancyPct = Math.round((occupiedRooms / totalRooms) * 100);

  const paidRevenue = bookings
    .filter((b) => b.payment_status === "paid")
    .reduce((sum, b) => sum + b.total_price, 0);
  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const activeGuests = bookings.filter(
    (b) => b.status === "checked_in" || b.status === "confirmed"
  ).length;

  const stats = [
    {
      title: "Total Pemesanan",
      value: String(bookings.length),
      icon: Calendar,
      change: `${pendingCount} menunggu konfirmasi`,
    },
    {
      title: "Kamar Tersedia",
      value: `${availableRooms} / ${totalRooms}`,
      icon: Bed,
      change: `${occupiedRooms} kamar terisi (${occupancyPct}%)`,
    },
    {
      title: "Pendapatan Lunas",
      value: `Rp${paidRevenue.toLocaleString("id-ID")}`,
      icon: DollarSign,
      change: "Dari pemesanan terbayar",
    },
    {
      title: "Tamu Aktif",
      value: String(activeGuests),
      icon: Users,
      change: "Confirmed & Check-in",
    },
  ];

  const weeklyRevenue = [
    { day: "Sen", amount: "Rp250.000", pct: 30 },
    { day: "Sel", amount: "Rp500.000", pct: 55 },
    { day: "Rab", amount: "Rp250.000", pct: 30 },
    { day: "Kam", amount: "Rp750.000", pct: 80 },
    { day: "Jum", amount: "Rp1.000.000", pct: 95 },
    { day: "Sab", amount: "Rp750.000", pct: 80 },
    { day: "Min", amount: "Rp500.000", pct: 55 },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: HOTEL_EASE }}
        className="bg-[#0B1B2E] text-white rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 border border-white/10 shadow-sm"
      >
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B33] block mb-1.5">
            Wisma Eldorado • Waingapu
          </span>
          <h2 className="text-xl sm:text-2xl font-heading font-bold">
            Selamat Datang, {adminName}
          </h2>
          <p className="text-sm text-white/70 mt-1">
            Pantau ketersediaan kamar, pemesanan tamu, dan laporan keuangan secara langsung.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 flex-shrink-0">
          <Button
            onClick={() => onNavigate("bookings")}
            className="bg-[#C59B33] hover:bg-[#b58c2b] text-[#0B1B2E] font-semibold rounded-xl h-10 px-4"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Kelola Pemesanan
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate("rooms")}
            className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-xl h-10 px-4"
          >
            Status Kamar
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: HOTEL_EASE }}
              whileHover={{ y: -3 }}
            >
              <Card className="border border-border/80 rounded-2xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold font-heading text-foreground">
                        {stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1.5">
                        {stat.change}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity & Animated Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="flex items-center text-lg font-heading">
              <Clock className="w-5 h-5 mr-2 text-primary" />
              Pemesanan Terbaru
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-primary"
              onClick={() => onNavigate("bookings")}
            >
              Kelola Semua
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {bookings.slice(0, 4).map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between p-3.5 bg-secondary/60 hover:bg-secondary transition-colors rounded-xl"
              >
                <div>
                  <p className="font-medium text-sm">{b.guest_name}</p>
                  <p className="text-xs text-muted-foreground">
                    {b.room_id} • Rp{b.total_price.toLocaleString("id-ID")}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg ${
                    b.status === "confirmed" || b.status === "checked_in"
                      ? "bg-emerald-100 text-emerald-800"
                      : b.status === "cancelled"
                      ? "bg-red-100 text-red-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {b.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="flex items-center text-lg font-heading">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Ringkasan 7 Hari Terakhir
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-primary"
              onClick={() => onNavigate("reports")}
            >
              Lihat Laporan
            </Button>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {weeklyRevenue.map((row, idx) => (
              <div key={row.day} className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-muted-foreground w-8">
                  {row.day}
                </span>
                <div className="flex-1 bg-secondary rounded-full h-2.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${row.pct}%` }}
                    transition={{
                      duration: 0.65,
                      delay: 0.1 + idx * 0.05,
                      ease: HOTEL_EASE,
                    }}
                    className="bg-primary h-full rounded-full"
                  />
                </div>
                <span className="text-xs font-semibold text-foreground w-24 text-right">
                  {row.amount}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
