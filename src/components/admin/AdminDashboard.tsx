import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { WismaEmblem } from "@/components/BrandLogo";
import BookingManagement from "./BookingManagement";
import RoomManagement from "./RoomManagement";
import SettingsManagement from "./SettingsManagement";
import FinancialReports from "./FinancialReports";
import AuditLog from "./AuditLog";
import DataProtection from "./DataProtection";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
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
    { id: "protection", label: "Keamanan", icon: Shield },
    { id: "settings", label: "Pengaturan", icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;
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
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary/35">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Midnight Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0B1B2E] text-white border-r border-white/10 transform transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <WismaEmblem className="w-8 h-9" />
            <div className="leading-none">
              <span className="font-brand font-medium text-sm tracking-[0.08em] uppercase block">
                Wisma Eldorado
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#C59B33] mt-1 block">
                Admin Panel
              </span>
            </div>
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

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#C59B33] text-[#0B1B2E] shadow-sm"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Admin Info & Logout */}
        <div className="flex-shrink-0 border-t border-white/10 p-4 space-y-3">
          <div className="p-3.5 bg-white/5 rounded-xl border border-white/10">
            <p className="text-sm font-medium text-white truncate">
              {adminUser.name}
            </p>
            <p className="text-xs text-white/60 truncate">{adminUser.email}</p>
            <span className="inline-block text-[10px] uppercase tracking-wider text-[#C59B33] font-semibold mt-1.5">
              {adminUser.role}
            </span>
          </div>
          <Button
            variant="outline"
            className="w-full bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white rounded-xl h-10"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-md border-b border-border px-4 py-3.5 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <h1 className="text-xl md:text-2xl font-heading font-bold tracking-tight">
                {sidebarItems.find((item) => item.id === activeTab)?.label ||
                  "Dashboard"}
              </h1>
            </div>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-xl h-9 px-3.5 text-xs"
            >
              <Link to="/">
                <span>Lihat Website</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 lg:p-8">{renderContent()}</main>
      </div>
    </div>
  );
};

// Dashboard Overview Component
const DashboardOverview = () => {
  const stats = [
    {
      title: "Total Pemesanan",
      value: "24",
      icon: Calendar,
      change: "+12% bulan ini",
      changeType: "positive",
    },
    {
      title: "Kamar Tersedia",
      value: "4 / 6",
      icon: Bed,
      change: "2 kamar terisi",
      changeType: "neutral",
    },
    {
      title: "Pendapatan Bulan Ini",
      value: "Rp 6.250.000",
      icon: DollarSign,
      change: "+8% dari bulan lalu",
      changeType: "positive",
    },
    {
      title: "Check-in Hari Ini",
      value: "3",
      icon: Users,
      change: "2 terkonfirmasi",
      changeType: "neutral",
    },
  ];

  const weeklyRevenue = [
    { day: "Sen", amount: "Rp 750.000", pct: 45 },
    { day: "Sel", amount: "Rp 1.000.000", pct: 60 },
    { day: "Rab", amount: "Rp 500.000", pct: 35 },
    { day: "Kam", amount: "Rp 1.250.000", pct: 75 },
    { day: "Jum", amount: "Rp 1.500.000", pct: 90 },
    { day: "Sab", amount: "Rp 1.500.000", pct: 90 },
    { day: "Min", amount: "Rp 1.000.000", pct: 60 },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className="border border-border/80 rounded-2xl shadow-sm"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold font-heading text-foreground">
                      {stat.value}
                    </p>
                    <p
                      className={`text-xs mt-1.5 ${
                        stat.changeType === "positive"
                          ? "text-emerald-600 font-medium"
                          : "text-muted-foreground"
                      }`}
                    >
                      {stat.change}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-lg font-heading">
              <Clock className="w-5 h-5 mr-2 text-primary" />
              Pemesanan Terbaru
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3.5 bg-secondary/60 rounded-xl">
              <div>
                <p className="font-medium text-sm">Budi Santoso</p>
                <p className="text-xs text-muted-foreground">
                  Double 1 • 2 malam (Rp500.000)
                </p>
              </div>
              <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-lg">
                Pending
              </span>
            </div>
            <div className="flex items-center justify-between p-3.5 bg-secondary/60 rounded-xl">
              <div>
                <p className="font-medium text-sm">Maria Rambu</p>
                <p className="text-xs text-muted-foreground">
                  Standar 1 • 1 malam (Rp250.000)
                </p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-lg">
                Confirmed
              </span>
            </div>
            <div className="flex items-center justify-between p-3.5 bg-secondary/60 rounded-xl">
              <div>
                <p className="font-medium text-sm">Andi Pratama</p>
                <p className="text-xs text-muted-foreground">
                  Twin 1 • 3 malam (Rp750.000)
                </p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-lg">
                Confirmed
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-lg font-heading">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Pendapatan 7 Hari Terakhir
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {weeklyRevenue.map((row) => (
              <div key={row.day} className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-muted-foreground w-8">
                  {row.day}
                </span>
                <div className="flex-1 bg-secondary rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all"
                    style={{ width: `${row.pct}%` }}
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
