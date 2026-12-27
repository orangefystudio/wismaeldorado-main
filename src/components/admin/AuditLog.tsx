import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, Search, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { gasClient, type AuditLogRecord } from "@/lib/gasClient";

const AuditLog = () => {
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await gasClient.getAuditLogs();
      setLogs(data);
    } catch {
      toast.error("Gagal memuat log audit");
    } finally {
      setLoading(false);
    }
  };

  const getBadge = (action: string) => {
    const map: Record<string, { label: string; className: string }> = {
      CREATE: { label: "Buat", className: "bg-emerald-100 text-emerald-800" },
      UPDATE: { label: "Ubah", className: "bg-blue-100 text-blue-800" },
      DELETE: { label: "Hapus", className: "bg-red-100 text-red-800" },
      LOGIN: { label: "Login", className: "bg-purple-100 text-purple-800" },
      LOGOUT: { label: "Logout", className: "bg-slate-100 text-slate-800" },
      VIEW: { label: "Lihat", className: "bg-amber-100 text-amber-800" },
    };
    const cfg = map[action] || map.VIEW;
    return <Badge className={cfg.className}>{cfg.label}</Badge>;
  };

  const filtered = logs.filter((log) => {
    const matchesSearch =
      log.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.table_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = actionFilter === "all" || log.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  const exportCsv = () => {
    const header = ["Waktu", "User", "Aksi", "Tabel", "ID", "Detail"].join(",");
    const rows = filtered.map((l) =>
      [
        l.created_at,
        `"${l.user_name}"`,
        l.action,
        l.table_name,
        l.record_id,
        `"${l.details}"`,
      ].join(",")
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `audit-log-wisma-eldorado-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Audit log diekspor");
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
          <h2 className="text-xl font-heading font-bold">Audit Log Aktivitas</h2>
          <p className="text-sm text-muted-foreground">
            Catatan perubahan data pemesanan, kamar, dan pengaturan
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchLogs} className="rounded-xl h-10">
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button onClick={exportCsv} className="bg-primary rounded-xl h-10">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari aktivitas, user, atau detail..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-11 rounded-xl bg-card"
          />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-full sm:w-44 h-11 rounded-xl bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Aksi</SelectItem>
            <SelectItem value="CREATE">Buat</SelectItem>
            <SelectItem value="UPDATE">Ubah</SelectItem>
            <SelectItem value="DELETE">Hapus</SelectItem>
            <SelectItem value="LOGIN">Login</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filtered.map((log, idx) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.03 }}
          >
          <Card className="border border-border/80 rounded-2xl shadow-sm hover:border-primary/30 transition-colors">
            <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  {getBadge(log.action)}
                  <span className="text-xs font-medium text-muted-foreground">
                    {log.table_name} • {log.user_name}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">{log.details}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {new Date(log.created_at).toLocaleString("id-ID")}
              </span>
            </CardContent>
          </Card>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <Card className="border border-border/80 rounded-2xl">
            <CardContent className="p-10 text-center text-sm text-muted-foreground">
              Belum ada aktivitas tercatat.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AuditLog;
