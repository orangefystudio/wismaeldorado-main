import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Mail, Loader2, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { WismaEmblem } from "@/components/BrandLogo";
import { toast } from "sonner";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

const Admin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const { user, adminUser, loading, signIn } = useAdminAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const now = Date.now();
    if (now < lockedUntil) {
      const waitSecs = Math.ceil((lockedUntil - now) / 1000);
      toast.error(`Terlalu banyak percobaan. Coba lagi dalam ${waitSecs} detik.`);
      return;
    }

    setIsLoading(true);

    const { error } = await signIn(email, password);
    if (error) {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setLockedUntil(Date.now() + 30000);
        setFailedAttempts(0);
        toast.error("Terlalu banyak percobaan gagal. Tunggu 30 detik.");
      } else if (error.message.toLowerCase().includes("email not confirmed")) {
        toast.error("Email belum dikonfirmasi. Silakan cek kotak masuk email Anda.");
      } else {
        toast.error("Email atau password salah");
      }
    } else {
      setFailedAttempts(0);
      toast.success("Login berhasil!");
    }

    setIsLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (user && adminUser) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-secondary/45 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        <Card className="w-full border border-border/80 bg-card shadow-xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 sm:p-9">
            {/* Brand Logo */}
            <div className="flex flex-col items-center text-center mb-7">
              <WismaEmblem withBadge className="w-16 h-16 shadow-md mb-4" />
              <h1 className="text-2xl font-heading font-bold tracking-tight">
                Admin Portal
              </h1>
              <p className="text-xs font-brand font-medium tracking-[0.14em] uppercase text-muted-foreground mt-1.5">
                Wisma Eldorado • Waingapu
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 rounded-xl"
                    placeholder="Masukkan email"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-11 rounded-xl"
                    placeholder="Masukkan password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-medium mt-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  "Masuk ke Dashboard"
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full h-11 rounded-xl font-medium"
                disabled={isLoading}
                onClick={() => {
                  setEmail("demo@wismaeldorado.com");
                  setPassword("DemoWisma2026!");
                  toast.info("Akun demo diisi. Klik 'Masuk ke Dashboard'.");
                }}
              >
                Isi Akun Demo
              </Button>
            </form>

            <div className="mt-6 pt-5 border-t border-border/70 text-center space-y-1">
              <p className="text-xs text-muted-foreground">
                Akses khusus pengelola Wisma Eldorado Waingapu
              </p>
              <p className="text-[11px] text-muted-foreground/80">
                Demo: <span className="font-medium text-foreground/80">demo@wismaeldorado.com</span> / <span className="font-medium text-foreground/80">DemoWisma2026!</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;
