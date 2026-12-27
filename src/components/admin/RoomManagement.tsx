import { useState, useEffect } from "react";
import { motion } from "framer-motion";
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
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Edit,
  Trash2,
  Bed,
  Users,
  Wifi,
  Tv,
  CarFront,
  UtensilsCrossed,
  Trees,
  ShowerHead,
  Snowflake,
  Save,
  X,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { gasClient, type RoomRecord, type RoomType } from "@/lib/gasClient";

const RoomManagement = () => {
  const { adminUser } = useAdminAuth();
  const [rooms, setRooms] = useState<RoomRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState<RoomRecord | null>(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price_per_night: 250000,
    max_guests: 2,
    room_type: "standard" as RoomType,
    amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"] as string[],
    images: [] as string[],
    is_available: true,
  });

  const availableAmenities = [
    { id: "ac", label: "AC", icon: Snowflake },
    { id: "wifi", label: "Wi-Fi", icon: Wifi },
    { id: "tv", label: "TV Kabel", icon: Tv },
    { id: "bathroom", label: "Kamar Mandi", icon: ShowerHead },
    { id: "hot_water", label: "Air Panas", icon: ShowerHead },
    { id: "parking", label: "Parkir", icon: CarFront },
    { id: "kitchen", label: "Dapur", icon: UtensilsCrossed },
    { id: "garden", label: "Taman", icon: Trees },
  ];

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const data = await gasClient.getRooms();
      setRooms(data);
    } catch {
      toast.error("Gagal memuat data kamar");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditingRoom(null);
    setFormData({
      name: "",
      description: "",
      price_per_night: 250000,
      max_guests: 2,
      room_type: "standard",
      amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"],
      images: [],
      is_available: true,
    });
    setShowModal(true);
  };

  const openEdit = (room: RoomRecord) => {
    setEditingRoom(room);
    setFormData({
      name: room.name,
      description: room.description,
      price_per_night: room.price_per_night,
      max_guests: room.max_guests,
      room_type: room.room_type,
      amenities: room.amenities || [],
      images: room.images || [],
      is_available: room.is_available,
    });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const record: RoomRecord = {
      id: editingRoom ? editingRoom.id : `room-${Date.now()}`,
      created_at: editingRoom ? editingRoom.created_at : now,
      updated_at: now,
      ...formData,
    };
    await gasClient.saveRoom(record, adminUser?.name || "Admin");
    toast.success(editingRoom ? "Kamar berhasil diperbarui" : "Kamar ditambahkan");
    setShowModal(false);
    fetchRooms();
  };

  const toggleAvailability = async (room: RoomRecord) => {
    await gasClient.saveRoom(
      {
        ...room,
        is_available: !room.is_available,
        updated_at: new Date().toISOString(),
      },
      adminUser?.name || "Admin"
    );
    toast.success(
      `${room.name} ditandai ${!room.is_available ? "Tersedia" : "Terisi"}`
    );
    fetchRooms();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus kamar ini?")) return;
    await gasClient.deleteRoom(id, adminUser?.name || "Admin");
    toast.success("Kamar dihapus");
    fetchRooms();
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await gasClient.uploadFileToDrive(file);
      setFormData((prev) => ({ ...prev, images: [...prev.images, url] }));
      toast.success("Gambar berhasil diunggah");
    } catch {
      toast.error("Gagal mengunggah gambar");
    } finally {
      setUploading(false);
    }
  };

  const toggleAmenity = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(id)
        ? prev.amenities.filter((a) => a !== id)
        : [...prev.amenities, id],
    }));
  };

  const getRoomTypeLabel = (type: RoomType) => {
    if (type === "deluxe") return "Double";
    if (type === "standard") return "Standar";
    return "Twin";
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
          <h2 className="text-xl font-heading font-bold">Manajemen Kamar</h2>
          <p className="text-sm text-muted-foreground">
            Kelola 6 kamar Wisma Eldorado (Double, Standar, Twin) &amp; ketersediaan
          </p>
        </div>
        <Button onClick={openCreate} className="bg-primary hover:bg-primary/90 rounded-xl">
          <Plus className="w-4 h-4 mr-2" />
          Tambah Kamar
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {rooms.map((room, idx) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: idx * 0.05 }}
            whileHover={{ y: -3 }}
          >
          <Card
            className="border border-border/80 rounded-2xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all flex flex-col h-full"
          >
            <CardContent className="p-6 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <Badge variant="outline" className="text-[11px] mb-2">
                    {getRoomTypeLabel(room.room_type)}
                  </Badge>
                  <h3 className="text-lg font-heading font-bold">{room.name}</h3>
                </div>
                <Badge
                  className={
                    room.is_available
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-red-100 text-red-800"
                  }
                >
                  {room.is_available ? "Tersedia" : "Terisi"}
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {room.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-5">
                <span className="inline-flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 text-primary" />
                  {getRoomTypeLabel(room.room_type)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-primary" />
                  Maks {room.max_guests} tamu
                </span>
              </div>

              <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-lg font-heading font-bold text-primary">
                    Rp{room.price_per_night.toLocaleString("id-ID")}
                  </span>
                  <span className="text-xs text-muted-foreground"> / malam</span>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={room.is_available}
                    onCheckedChange={() => toggleAvailability(room)}
                    aria-label="Toggle ketersediaan"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-lg"
                    onClick={() => openEdit(room)}
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-lg text-destructive hover:text-destructive"
                    onClick={() => handleDelete(room.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-heading font-bold">
                  {editingRoom ? "Edit Kamar" : "Tambah Kamar"}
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
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Nama Kamar</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Mis. Double 1"
                      required
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label>Tipe Kamar</Label>
                    <Select
                      value={formData.room_type}
                      onValueChange={(v) =>
                        setFormData({ ...formData, room_type: v as RoomType })
                      }
                    >
                      <SelectTrigger className="mt-1 h-10 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="deluxe">Double</SelectItem>
                        <SelectItem value="standard">Standar</SelectItem>
                        <SelectItem value="twin">Twin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Tarif per Malam (Rp)</Label>
                    <Input
                      type="number"
                      value={formData.price_per_night}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          price_per_night: Number(e.target.value) || 0,
                        })
                      }
                      required
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label>Maksimal Tamu</Label>
                    <Input
                      type="number"
                      min={1}
                      value={formData.max_guests}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          max_guests: Number(e.target.value) || 1,
                        })
                      }
                      required
                      className="mt-1 h-10 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label>Deskripsi</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                    required
                    className="mt-1 rounded-xl"
                  />
                </div>

                <div>
                  <Label className="block mb-2">Fasilitas Kamar</Label>
                  <div className="flex flex-wrap gap-2">
                    {availableAmenities.map((item) => {
                      const active = formData.amenities.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAmenity(item.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            active
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-secondary/60 text-foreground border-border"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <Label className="block mb-1.5">Upload Foto ke Google Drive</Label>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-secondary/50 hover:bg-secondary cursor-pointer text-xs font-medium">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? "Mengunggah..." : "Pilih Gambar"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadImage}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                  {formData.images.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1.5">
                      {formData.images.length} gambar tersimpan
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={formData.is_available}
                      onCheckedChange={(v) =>
                        setFormData({ ...formData, is_available: v })
                      }
                    />
                    <span className="text-sm">Kamar Tersedia</span>
                  </div>
                  <div className="flex gap-2">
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
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default RoomManagement;
