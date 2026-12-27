import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarPicker } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Phone,
  Mail,
  Calendar,
  X,
  Save,
} from "lucide-react";
import { toast } from "sonner";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import {
  gasClient,
  type BookingRecord,
  type BookingStatus,
  type PaymentStatus,
} from "@/lib/gasClient";

const EMPTY_FORM = {
  guest_name: "",
  guest_email: "",
  guest_phone: "",
  check_in: "",
  check_out: "",
  room_id: "Double 1",
  total_price: 250000,
  status: "pending" as BookingStatus,
  payment_status: "pending" as PaymentStatus,
  notes: "",
};

const BookingManagement = () => {
  const { adminUser } = useAdminAuth();
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<BookingRecord | null>(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await gasClient.getBookings();
      setBookings(data);
    } catch {
      toast.error("Gagal memuat data pemesanan");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setFormData(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (booking: BookingRecord) => {
    setEditing(booking);
    setFormData({
      guest_name: booking.guest_name,
      guest_email: booking.guest_email,
      guest_phone: booking.guest_phone,
      check_in: booking.check_in,
      check_out: booking.check_out,
      room_id: booking.room_id,
      total_price: booking.total_price,
      status: booking.status,
      payment_status: booking.payment_status,
      notes: booking.notes || "",
    });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const record: BookingRecord = {
      id: editing ? editing.id : `bk-${Date.now()}`,
      created_at: editing ? editing.created_at : now,
      updated_at: now,
      ...formData,
    };

    await gasClient.saveBooking(record, adminUser?.name || "Admin");
    toast.success(editing ? "Pemesanan diperbarui" : "Pemesanan ditambahkan");
    setShowModal(false);
    fetchBookings();
  };

  const updateStatus = async (booking: BookingRecord, status: BookingStatus) => {
    await gasClient.saveBooking(
      { ...booking, status, updated_at: new Date().toISOString() },
      adminUser?.name || "Admin"
    );
    toast.success("Status pemesanan diperbarui");
    fetchBookings();
  };

  const updatePayment = async (
    booking: BookingRecord,
    payment_status: PaymentStatus
  ) => {
    await gasClient.saveBooking(
      { ...booking, payment_status, updated_at: new Date().toISOString() },
      adminUser?.name || "Admin"
    );
    toast.success("Status pembayaran diperbarui");
    fetchBookings();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus pemesanan ini?")) return;
    await gasClient.deleteBooking(id, adminUser?.name || "Admin");
    toast.success("Pemesanan dihapus");
    fetchBookings();
  };

  const getStatusBadge = (status: BookingStatus) => {
    const map: Record<BookingStatus, { label: string; className: string }> = {
      pending: { label: "Pending", className: "bg-amber-100 text-amber-800" },
      confirmed: { label: "Dikonfirmasi", className: "bg-blue-100 text-blue-800" },
      checked_in: { label: "Check-in", className: "bg-emerald-100 text-emerald-800" },
      checked_out: { label: "Check-out", className: "bg-slate-100 text-slate-800" },
      cancelled: { label: "Dibatalkan", className: "bg-red-100 text-red-800" },
    };
    const cfg = map[status] || map.pending;
    return <Badge className={cfg.className}>{cfg.label}</Badge>;
  };

  const filtered = bookings.filter((b) => {
    const matchesSearch =
      b.guest_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.guest_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.guest_phone.includes(searchTerm) ||
      b.room_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold">Kelola Pemesanan</h2>
          <p className="text-sm text-muted-foreground">
            Tambah, edit, dan perbarui status tamu Wisma Eldorado
          </p>
        </div>
        <Button onClick={openCreate} className="bg-primary hover:bg-primary/90 rounded-xl">
          <Plus className="w-4 h-4 mr-2" />
          Tambah Pemesanan
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama tamu, kamar, atau nomor HP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-11 rounded-xl bg-card"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48 h-11 rounded-xl bg-card">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Dikonfirmasi</SelectItem>
            <SelectItem value="checked_in">Check-in</SelectItem>
            <SelectItem value="checked_out">Check-out</SelectItem>
            <SelectItem value="cancelled">Dibatalkan</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* List */}
      <div className="space-y-4">
        {filtered.map((booking, idx) => (
          <motion.div
            key={booking.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
          >
          <Card
            className="border border-border/80 rounded-2xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
          >
            <CardContent className="p-5 sm:p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-heading font-bold text-base">
                      {booking.guest_name}
                    </h3>
                    {getStatusBadge(booking.status)}
                    <Badge variant="outline" className="text-xs">
                      {booking.room_id}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" />
                      {booking.guest_phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" />
                      {booking.guest_email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {booking.check_in} → {booking.check_out}
                    </span>
                  </div>
                  {booking.notes && (
                    <p className="text-xs text-muted-foreground italic">
                      Catatan: {booking.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="text-right mr-2">
                    <p className="text-base font-heading font-bold text-primary">
                      Rp{booking.total_price.toLocaleString("id-ID")}
                    </p>
                  </div>

                  <Select
                    value={booking.status}
                    onValueChange={(v) => updateStatus(booking, v as BookingStatus)}
                  >
                    <SelectTrigger className="w-36 h-9 rounded-lg text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Dikonfirmasi</SelectItem>
                      <SelectItem value="checked_in">Check-in</SelectItem>
                      <SelectItem value="checked_out">Check-out</SelectItem>
                      <SelectItem value="cancelled">Dibatalkan</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select
                    value={booking.payment_status}
                    onValueChange={(v) => updatePayment(booking, v as PaymentStatus)}
                  >
                    <SelectTrigger className="w-32 h-9 rounded-lg text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Belum Bayar</SelectItem>
                      <SelectItem value="paid">Lunas</SelectItem>
                      <SelectItem value="refunded">Refund</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 w-9 p-0 rounded-lg"
                    onClick={() => openEdit(booking)}
                    aria-label="Edit pemesanan"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 w-9 p-0 rounded-lg text-destructive hover:text-destructive"
                    onClick={() => handleDelete(booking.id)}
                    aria-label="Hapus pemesanan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <Card className="border border-border/80 rounded-2xl">
            <CardContent className="p-10 text-center text-sm text-muted-foreground">
              Tidak ada data pemesanan yang sesuai.
            </CardContent>
          </Card>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-heading font-bold">
                  {editing ? "Edit Pemesanan" : "Tambah Pemesanan"}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowModal(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <Label>Nama Tamu</Label>
                  <Input
                    value={formData.guest_name}
                    onChange={(e) =>
                      setFormData({ ...formData, guest_name: e.target.value })
                    }
                    required
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>No. Telepon</Label>
                    <Input
                      value={formData.guest_phone}
                      onChange={(e) =>
                        setFormData({ ...formData, guest_phone: e.target.value })
                      }
                      required
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={formData.guest_email}
                      onChange={(e) =>
                        setFormData({ ...formData, guest_email: e.target.value })
                      }
                      required
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Check-In</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full justify-start text-left font-normal mt-1 h-10 rounded-xl"
                        >
                          <Calendar className="mr-2 h-4 w-4 text-primary" />
                          {formData.check_in
                            ? format(new Date(formData.check_in), "dd MMM yyyy")
                            : "Pilih tanggal"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarPicker
                          mode="single"
                          selected={formData.check_in ? new Date(formData.check_in) : undefined}
                          onSelect={(d) =>
                            setFormData({
                              ...formData,
                              check_in: d ? format(d, "yyyy-MM-dd") : "",
                            })
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label>Check-Out</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full justify-start text-left font-normal mt-1 h-10 rounded-xl"
                        >
                          <Calendar className="mr-2 h-4 w-4 text-primary" />
                          {formData.check_out
                            ? format(new Date(formData.check_out), "dd MMM yyyy")
                            : "Pilih tanggal"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarPicker
                          mode="single"
                          selected={formData.check_out ? new Date(formData.check_out) : undefined}
                          onSelect={(d) =>
                            setFormData({
                              ...formData,
                              check_out: d ? format(d, "yyyy-MM-dd") : "",
                            })
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Kamar</Label>
                    <Select
                      value={formData.room_id}
                      onValueChange={(v) => setFormData({ ...formData, room_id: v })}
                    >
                      <SelectTrigger className="mt-1 h-10 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Double 1">Double 1</SelectItem>
                        <SelectItem value="Double 2">Double 2</SelectItem>
                        <SelectItem value="Standar 1">Standar 1</SelectItem>
                        <SelectItem value="Standar 2">Standar 2</SelectItem>
                        <SelectItem value="Twin 1">Twin 1</SelectItem>
                        <SelectItem value="Twin 2">Twin 2</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Total Harga (Rp)</Label>
                    <Input
                      type="number"
                      value={formData.total_price}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          total_price: Number(e.target.value) || 0,
                        })
                      }
                      required
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <Label>Catatan</Label>
                  <Textarea
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    rows={2}
                    className="mt-1 rounded-xl"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowModal(false)}
                    className="rounded-xl"
                  >
                    Batal
                  </Button>
                  <Button type="submit" className="bg-primary rounded-xl">
                    <Save className="w-4 h-4 mr-2" />
                    Simpan
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default BookingManagement;
