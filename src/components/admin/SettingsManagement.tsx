import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Save, Upload, Plus, X, Globe, Phone, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { gasClient, type SettingsRecord } from "@/lib/gasClient";

const SettingsManagement = () => {
  const { adminUser } = useAdminAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newFacility, setNewFacility] = useState("");
  const [formData, setFormData] = useState<SettingsRecord>({
    id: "default-settings",
    updated_at: new Date().toISOString(),
    site_title: "",
    site_description: "",
    contact_phone: "",
    contact_email: "",
    contact_address: "",
    logo_url: "",
    hero_image_url: "",
    about_description: "",
    facilities: [],
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const data = await gasClient.getSettings();
      setFormData(data);
    } catch {
      toast.error("Gagal memuat pengaturan");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await gasClient.saveSettings(
        { ...formData, updated_at: new Date().toISOString() },
        adminUser?.name || "Admin"
      );
      toast.success("Pengaturan website berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan pengaturan");
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (
    field: "logo_url" | "hero_image_url",
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await gasClient.uploadFileToDrive(file);
      setFormData((prev) => ({ ...prev, [field]: url }));
      toast.success("File berhasil diunggah ke Google Drive");
    } catch {
      toast.error("Gagal mengunggah file");
    }
  };

  const addFacility = () => {
    const clean = newFacility.trim();
    if (!clean) return;
    if (formData.facilities.includes(clean)) return;
    setFormData((prev) => ({
      ...prev,
      facilities: [...prev.facilities, clean],
    }));
    setNewFacility("");
  };

  const removeFacility = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      facilities: prev.facilities.filter((f) => f !== item),
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold">Pengaturan Website</h2>
          <p className="text-sm text-muted-foreground">
            Edit profil Wisma Eldorado, kontak, alamat, dan fasilitas (tersimpan di Google Sheets)
          </p>
        </div>
        <Button type="submit" disabled={saving} className="bg-primary rounded-xl">
          <Save className="w-4 h-4 mr-2" />
          {saving ? "Menyimpan..." : "Simpan Pengaturan"}
        </Button>
      </div>

      <Card className="border border-border/80 rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-heading flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" />
            Informasi Umum
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Judul Website</Label>
            <Input
              value={formData.site_title}
              onChange={(e) =>
                setFormData({ ...formData, site_title: e.target.value })
              }
              className="mt-1 h-11 rounded-xl"
            />
          </div>
          <div>
            <Label>Deskripsi Singkat (Hero / SEO)</Label>
            <Textarea
              value={formData.site_description}
              onChange={(e) =>
                setFormData({ ...formData, site_description: e.target.value })
              }
              rows={2}
              className="mt-1 rounded-xl"
            />
          </div>
          <div>
            <Label>Tentang Wisma</Label>
            <Textarea
              value={formData.about_description}
              onChange={(e) =>
                setFormData({ ...formData, about_description: e.target.value })
              }
              rows={3}
              className="mt-1 rounded-xl"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/80 rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-heading flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Kontak &amp; Alamat
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-primary" />
                Telepon / WhatsApp
              </Label>
              <Input
                value={formData.contact_phone}
                onChange={(e) =>
                  setFormData({ ...formData, contact_phone: e.target.value })
                }
                className="mt-1 h-11 rounded-xl"
              />
            </div>
            <div>
              <Label className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-primary" />
                Email Resmi
              </Label>
              <Input
                value={formData.contact_email}
                onChange={(e) =>
                  setFormData({ ...formData, contact_email: e.target.value })
                }
                className="mt-1 h-11 rounded-xl"
              />
            </div>
          </div>
          <div>
            <Label>Alamat Lengkap</Label>
            <Textarea
              value={formData.contact_address}
              onChange={(e) =>
                setFormData({ ...formData, contact_address: e.target.value })
              }
              rows={2}
              className="mt-1 rounded-xl"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/80 rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-heading">
            Fasilitas &amp; Media Google Drive
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <Label className="block mb-2">Daftar Fasilitas</Label>
            <div className="flex flex-wrap gap-2 mb-3">
              {formData.facilities.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => removeFacility(item)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newFacility}
                onChange={(e) => setNewFacility(e.target.value)}
                placeholder="Tambah fasilitas baru..."
                className="h-10 rounded-xl"
              />
              <Button
                type="button"
                variant="outline"
                onClick={addFacility}
                className="rounded-xl"
              >
                <Plus className="w-4 h-4 mr-1" />
                Tambah
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
            <div>
              <Label className="block mb-1.5">Logo URL (atau Upload Drive)</Label>
              <div className="flex gap-2">
                <Input
                  value={formData.logo_url}
                  onChange={(e) =>
                    setFormData({ ...formData, logo_url: e.target.value })
                  }
                  className="h-10 rounded-xl"
                />
                <label className="inline-flex items-center justify-center px-3 rounded-xl border border-border bg-secondary/50 hover:bg-secondary cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload("logo_url", e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            <div>
              <Label className="block mb-1.5">Hero Image URL (atau Upload Drive)</Label>
              <div className="flex gap-2">
                <Input
                  value={formData.hero_image_url}
                  onChange={(e) =>
                    setFormData({ ...formData, hero_image_url: e.target.value })
                  }
                  placeholder="/assets/hero-guesthouse.jpg"
                  className="h-10 rounded-xl"
                />
                <label className="inline-flex items-center justify-center px-3 rounded-xl border border-border bg-secondary/50 hover:bg-secondary cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload("hero_image_url", e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </form>
  );
};

export default SettingsManagement;
