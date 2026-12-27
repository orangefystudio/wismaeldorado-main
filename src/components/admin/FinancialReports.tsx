import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DollarSign,
  Calendar,
  Download,
  BarChart3,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { gasClient, type BookingRecord } from "@/lib/gasClient";

const FinancialReports = () => {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("30");

  useEffect(() => {
    fetchBookings();
  }, [period]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const all = await gasClient.getBookings();
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - parseInt(period, 10));
      setBookings(
        all.filter((b) => new Date(b.created_at) >= cutoff)
      );
    } catch {
      toast.error("Gagal memuat laporan");
    } finally {
      setLoading(false);
    }
  };

  const totalPaid = bookings
    .filter((b) => b.payment_status === "paid")
    .reduce((sum, b) => sum + b.total_price, 0);

  const totalPending = bookings
    .filter((b) => b.payment_status === "pending" && b.status !== "cancelled")
    .reduce((sum, b) => sum + b.total_price, 0);

  const confirmedCount = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "checked_in" || b.status === "checked_out"
  ).length;

  const exportCsv = () => {
    const header = ["ID", "Tanggal", "Tamu", "Kamar", "Check-In", "Check-Out", "Total", "Status", "Pembayaran"].join(",");
    const rows = bookings.map((b) =>
      [
        b.id,
        b.created_at.slice(0, 10),
        `"${b.guest_name}"`,
        `"${b.room_id}"`,
        b.check_in,
        b.check_out,
        b.total_price,
        b.status,
        b.payment_status,
      ].join(",")
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan-wisma-eldorado-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Laporan CSV berhasil diunduh");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold">Laporan Keuangan</h2>
          <p className="text-sm text-muted-foreground">
            Ringkasan pendapatan &amp; pemesanan dari Google Sheets / penyimpanan lokal
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-36 h-10 rounded-xl bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 Hari</SelectItem>
              <SelectItem value="30">30 Hari</SelectItem>
              <SelectItem value="90">90 Hari</SelectItem>
              <SelectItem value="365">1 Tahun</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={fetchBookings} className="rounded-xl h-10">
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button onClick={exportCsv} className="bg-primary rounded-xl h-10">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Pendapatan Lunas</p>
                <p className="text-2xl font-heading font-bold text-primary">
                  Rp{totalPaid.toLocaleString("id-ID")}
                </p>
              </div>
              <DollarSign className="w-7 h-7 text-primary/70" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Menunggu Bayar</p>
                <p className="text-2xl font-heading font-bold text-amber-600">
                  Rp{totalPending.toLocaleString("id-ID")}
                </p>
              </div>
              <BarChart3 className="w-7 h-7 text-amber-500/70" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Pemesanan</p>
                <p className="text-2xl font-heading font-bold">{bookings.length}</p>
              </div>
              <Calendar className="w-7 h-7 text-primary/70" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/80 rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Terkonfirmasi</p>
                <p className="text-2xl font-heading font-bold text-emerald-600">
                  {confirmedCount}
                </p>
              </div>
              <CheckCircle2 className="w-7 h-7 text-emerald-600/70" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border/80 rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-heading">Rincian Transaksi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="pb-3 font-medium">Tamu</th>
                  <th className="pb-3 font-medium">Kamar</th>
                  <th className="pb-3 font-medium">Tanggal</th>
                  <th className="pb-3 font-medium">Total</th>
                  <th className="pb-3 font-medium">Pembayaran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="py-3 font-medium">{b.guest_name}</td>
                    <td className="py-3 text-muted-foreground">{b.room_id}</td>
                    <td className="py-3 text-muted-foreground">
                      {b.check_in} → {b.check_out}
                    </td>
                    <td className="py-3 font-semibold">
                      Rp{b.total_price.toLocaleString("id-ID")}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                          b.payment_status === "paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.payment_status === "paid" ? "Lunas" : "Belum Bayar"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FinancialReports;
