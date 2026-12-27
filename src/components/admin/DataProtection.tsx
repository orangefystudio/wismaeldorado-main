import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Download, CheckCircle2, Lock, Database } from "lucide-react";
import { toast } from "sonner";
import { gasClient } from "@/lib/gasClient";

const DataProtection = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadBackup = async () => {
    setIsGenerating(true);
    try {
      const backup = await gasClient.exportBackupData();
      const json = JSON.stringify(backup, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `wisma-eldorado-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Backup lengkap berhasil diunduh");
    } catch {
      toast.error("Gagal membuat backup data");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-heading font-bold flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Keamanan &amp; Perlindungan Data
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Status keamanan website, sesi admin, dan ekspor cadangan data Wisma Eldorado
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card className="border border-emerald-200 bg-emerald-50/70 rounded-2xl">
          <CardContent className="p-5 flex items-center gap-3">
            <CheckCircle2 className="w-7 h-7 text-emerald-600 flex-shrink-0" />
            <div>
              <h3 className="font-heading font-semibold text-sm text-emerald-900">
                Header Keamanan Aktif
              </h3>
              <p className="text-xs text-emerald-700">
                CSP, HSTS, Anti-XSS &amp; No-Store Admin
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-blue-200 bg-blue-50/70 rounded-2xl">
          <CardContent className="p-5 flex items-center gap-3">
            <Lock className="w-7 h-7 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-heading font-semibold text-sm text-blue-900">
                Auto-Logout 30 Menit
              </h3>
              <p className="text-xs text-blue-700">
                Sesi SHA-256 &amp; anti brute-force
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-amber-200 bg-amber-50/70 rounded-2xl">
          <CardContent className="p-5 flex items-center gap-3">
            <Database className="w-7 h-7 text-amber-600 flex-shrink-0" />
            <div>
              <h3 className="font-heading font-semibold text-sm text-amber-900">
                {gasClient.isConnected() ? "Google Sheets Aktif" : "Mode Lokal Siap GAS"}
              </h3>
              <p className="text-xs text-amber-700">
                {gasClient.isConnected()
                  ? "Tersinkron ke Spreadsheet & Drive"
                  : "Siap disambungkan ke Apps Script"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border/80 rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-heading">
            Unduh Cadangan Data (JSON)
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Ekspor seluruh data Pemesanan, Kamar, Pengaturan, dan Audit Log ke dalam satu file JSON sebagai cadangan.
          </p>
          <Button
            onClick={handleDownloadBackup}
            disabled={isGenerating}
            className="bg-primary rounded-xl flex-shrink-0"
          >
            <Download className="w-4 h-4 mr-2" />
            {isGenerating ? "Membuat Backup..." : "Unduh Backup"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataProtection;
