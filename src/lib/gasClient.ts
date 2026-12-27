/**
 * Google Apps Script (Spreadsheet + Drive) client with seamless localStorage fallback.
 * When VITE_GAS_WEBAPP_URL is configured, reads/writes sync to Google Sheets & Drive.
 */

export type RoomType = "deluxe" | "standard" | "twin";
export type BookingStatus = "pending" | "confirmed" | "checked_in" | "checked_out" | "cancelled";
export type PaymentStatus = "pending" | "paid" | "refunded";

export interface BookingRecord {
  id: string;
  created_at: string;
  updated_at: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  check_in: string;
  check_out: string;
  room_id: string;
  total_price: number;
  status: BookingStatus;
  payment_status: PaymentStatus;
  notes?: string;
}

export interface RoomRecord {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  price_per_night: number;
  max_guests: number;
  room_type: RoomType;
  amenities: string[];
  images: string[];
  is_available: boolean;
}

export interface SettingsRecord {
  id: string;
  updated_at: string;
  site_title: string;
  site_description: string;
  seo_keywords: string;
  hero_title: string;
  contact_phone: string;
  whatsapp_number: string;
  contact_email: string;
  contact_address: string;
  logo_url: string;
  hero_image_url: string;
  about_description: string;
  facilities: string[];
}

export interface AuditLogRecord {
  id: string;
  created_at: string;
  user_name: string;
  action: "CREATE" | "UPDATE" | "DELETE" | "LOGIN" | "LOGOUT" | "VIEW";
  table_name: string;
  record_id: string;
  details: string;
}

const GAS_URL = import.meta.env.VITE_GAS_WEBAPP_URL as string | undefined;

const KEYS = {
  bookings: "wisma_eldorado_gas_bookings",
  rooms: "wisma_eldorado_gas_rooms",
  settings: "wisma_eldorado_gas_settings",
  auditLogs: "wisma_eldorado_gas_audit_logs",
};

const nowIso = () => new Date().toISOString();

const SEED_ROOMS: RoomRecord[] = [
  {
    id: "room-double-1",
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-27T00:00:00.000Z",
    name: "Double 1",
    description: "Kamar bersih dan lega dengan satu tempat tidur double.",
    price_per_night: 250000,
    max_guests: 2,
    room_type: "deluxe",
    amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"],
    images: [],
    is_available: true,
  },
  {
    id: "room-double-2",
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-27T00:00:00.000Z",
    name: "Double 2",
    description: "Kamar nyaman dengan ranjang double dan fasilitas lengkap.",
    price_per_night: 250000,
    max_guests: 2,
    room_type: "deluxe",
    amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"],
    images: [],
    is_available: true,
  },
  {
    id: "room-standar-1",
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-27T00:00:00.000Z",
    name: "Standar 1",
    description: "Kamar rapi dan tenang dengan tempat tidur double untuk istirahat nyaman.",
    price_per_night: 250000,
    max_guests: 2,
    room_type: "standard",
    amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"],
    images: [],
    is_available: true,
  },
  {
    id: "room-standar-2",
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-27T00:00:00.000Z",
    name: "Standar 2",
    description: "Kamar tenang dan bersih dengan seluruh fasilitas dasar.",
    price_per_night: 250000,
    max_guests: 2,
    room_type: "standard",
    amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"],
    images: [],
    is_available: false,
  },
  {
    id: "room-twin-1",
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-27T00:00:00.000Z",
    name: "Twin 1",
    description: "Kamar dengan dua tempat tidur single, cocok untuk teman atau keluarga.",
    price_per_night: 250000,
    max_guests: 2,
    room_type: "twin",
    amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"],
    images: [],
    is_available: true,
  },
  {
    id: "room-twin-2",
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-27T00:00:00.000Z",
    name: "Twin 2",
    description: "Ruangan rapi dengan dua tempat tidur terpisah yang nyaman.",
    price_per_night: 250000,
    max_guests: 2,
    room_type: "twin",
    amenities: ["ac", "wifi", "tv", "bathroom", "hot_water", "parking"],
    images: [],
    is_available: false,
  },
];

const SEED_BOOKINGS: BookingRecord[] = [
  {
    id: "bk-001",
    created_at: "2026-12-26T08:00:00.000Z",
    updated_at: "2026-12-26T08:00:00.000Z",
    guest_name: "Budi Santoso",
    guest_email: "budi.santoso@email.com",
    guest_phone: "+62 813-4421-8890",
    check_in: "2026-12-27",
    check_out: "2026-12-29",
    room_id: "Double 1",
    total_price: 500000,
    status: "pending",
    payment_status: "pending",
    notes: "Check-in sore sekitar pukul 16.00 WITA",
  },
  {
    id: "bk-002",
    created_at: "2026-12-25T10:30:00.000Z",
    updated_at: "2026-12-26T09:00:00.000Z",
    guest_name: "Maria Rambu",
    guest_email: "maria.rambu@email.com",
    guest_phone: "+62 821-9876-5432",
    check_in: "2026-12-27",
    check_out: "2026-12-28",
    room_id: "Standar 2",
    total_price: 250000,
    status: "checked_in",
    payment_status: "paid",
    notes: "Pembayaran via QRIS",
  },
  {
    id: "bk-003",
    created_at: "2026-12-24T14:15:00.000Z",
    updated_at: "2026-12-25T11:00:00.000Z",
    guest_name: "Andi Pratama",
    guest_email: "andi.pratama@email.com",
    guest_phone: "+62 852-3311-7744",
    check_in: "2026-12-27",
    check_out: "2026-12-30",
    room_id: "Twin 2",
    total_price: 750000,
    status: "confirmed",
    payment_status: "paid",
    notes: "Perjalanan dinas, pembayaran transfer bank",
  },
];

const SEED_SETTINGS: SettingsRecord = {
  id: "default-settings",
  updated_at: "2026-12-27T00:00:00.000Z",
  site_title: "Wisma Eldorado | Penginapan Murah di Waingapu, Sumba Timur",
  site_description:
    "Penginapan dengan 6 kamar ber-AC yang bersih, tenang, dan mudah dijangkau di Kota Waingapu, Sumba Timur. Mulai Rp250.000/malam, dekat Bandara Umbu Mehang Kunda & Bukit Wairinding.",
  seo_keywords:
    "penginapan di waingapu, penginapan murah di waingapu, hotel waingapu, penginapan sumba timur, hotel murah sumba timur, wisma sumba, penginapan dekat bandara umbu mehang kunda, penginapan dekat bukit wairinding, pantai walakiri, wisma eldorado waingapu",
  hero_title: "Wisma Eldorado Waingapu",
  contact_phone: "+62 812-3456-7890",
  whatsapp_number: "6281234567890",
  contact_email: "info@wismaeldorado.com",
  contact_address:
    "Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, Nusa Tenggara Tim.",
  logo_url: "/WismaEldorado-logo.png",
  hero_image_url: "",
  about_description:
    "Terletak di Jl. Matawai Amahu No.23, Kambajawa, Wisma Eldorado menyediakan 6 kamar ber-AC yang rapi dan terawat. Cocok untuk tamu dinas, pekerja lapangan, maupun wisatawan yang berkunjung ke Sumba Timur.",
  facilities: [
    "AC di Semua Kamar",
    "Kamar Mandi Pribadi",
    "Wi-Fi Cepat Gratis",
    "TV Kabel",
    "Area Parkir Luas",
    "Dapur Bersama",
    "Resepsionis 24 Jam",
    "Taman Outdoor",
  ],
};

const SEED_AUDIT_LOGS: AuditLogRecord[] = [
  {
    id: "log-001",
    created_at: "2026-12-27T02:00:00.000Z",
    user_name: "Admin Wisma Eldorado",
    action: "LOGIN",
    table_name: "admin_session",
    record_id: "wisma-admin-01",
    details: "Login ke Admin Panel Wisma Eldorado",
  },
  {
    id: "log-002",
    created_at: "2026-12-26T09:00:00.000Z",
    user_name: "Admin Wisma Eldorado",
    action: "UPDATE",
    table_name: "bookings",
    record_id: "bk-002",
    details: "Konfirmasi check-in tamu Maria Rambu (Standar 2)",
  },
];

function readLocal<T>(key: string, seed: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
    localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  } catch {
    return seed;
  }
}

function writeLocal<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore quota errors
  }
}

async function gasGet<T>(action: string): Promise<T | null> {
  if (!GAS_URL) return null;
  const res = await fetch(`${GAS_URL}?action=${encodeURIComponent(action)}`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "GAS request failed");
  return json.data as T;
}

async function gasPost<T>(action: string, payload: unknown): Promise<T | null> {
  if (!GAS_URL) return null;
  const res = await fetch(GAS_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, payload }),
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "GAS request failed");
  return json.data as T;
}

export const gasClient = {
  isConnected: () => Boolean(GAS_URL),

  // BOOKINGS
  async getBookings(): Promise<BookingRecord[]> {
    try {
      const remote = await gasGet<BookingRecord[]>("bookings");
      if (remote) {
        writeLocal(KEYS.bookings, remote);
        return remote;
      }
    } catch (e) {
      console.warn("GAS fallback to local bookings:", e);
    }
    return readLocal<BookingRecord[]>(KEYS.bookings, SEED_BOOKINGS);
  },

  async saveBooking(record: BookingRecord, actorName = "Admin"): Promise<BookingRecord> {
    const list = readLocal<BookingRecord[]>(KEYS.bookings, SEED_BOOKINGS);
    const exists = list.some((b) => b.id === record.id);
    const updated = exists
      ? list.map((b) => (b.id === record.id ? record : b))
      : [record, ...list];
    writeLocal(KEYS.bookings, updated);

    try {
      await gasPost("upsertBooking", record);
    } catch (e) {
      console.warn("GAS saveBooking sync failed:", e);
    }

    await this.appendAuditLog({
      id: `log-${Date.now()}`,
      created_at: nowIso(),
      user_name: actorName,
      action: exists ? "UPDATE" : "CREATE",
      table_name: "bookings",
      record_id: record.id,
      details: `${exists ? "Perbarui" : "Tambah"} pemesanan ${record.guest_name} (${record.room_id})`,
    });

    return record;
  },

  async deleteBooking(id: string, actorName = "Admin"): Promise<void> {
    const list = readLocal<BookingRecord[]>(KEYS.bookings, SEED_BOOKINGS);
    writeLocal(
      KEYS.bookings,
      list.filter((b) => b.id !== id)
    );
    try {
      await gasPost("deleteBooking", { id });
    } catch (e) {
      console.warn("GAS deleteBooking sync failed:", e);
    }
    await this.appendAuditLog({
      id: `log-${Date.now()}`,
      created_at: nowIso(),
      user_name: actorName,
      action: "DELETE",
      table_name: "bookings",
      record_id: id,
      details: `Hapus pemesanan ${id}`,
    });
  },

  // ROOMS
  async getRooms(): Promise<RoomRecord[]> {
    try {
      const remote = await gasGet<RoomRecord[]>("rooms");
      if (remote && remote.length > 0) {
        writeLocal(KEYS.rooms, remote);
        return remote;
      }
    } catch (e) {
      console.warn("GAS fallback to local rooms:", e);
    }
    return readLocal<RoomRecord[]>(KEYS.rooms, SEED_ROOMS);
  },

  async saveRoom(record: RoomRecord, actorName = "Admin"): Promise<RoomRecord> {
    const list = readLocal<RoomRecord[]>(KEYS.rooms, SEED_ROOMS);
    const exists = list.some((r) => r.id === record.id);
    const updated = exists
      ? list.map((r) => (r.id === record.id ? record : r))
      : [record, ...list];
    writeLocal(KEYS.rooms, updated);

    try {
      await gasPost("upsertRoom", record);
    } catch (e) {
      console.warn("GAS saveRoom sync failed:", e);
    }

    await this.appendAuditLog({
      id: `log-${Date.now()}`,
      created_at: nowIso(),
      user_name: actorName,
      action: exists ? "UPDATE" : "CREATE",
      table_name: "rooms",
      record_id: record.id,
      details: `${exists ? "Perbarui" : "Tambah"} kamar ${record.name} (Rp${record.price_per_night.toLocaleString("id-ID")})`,
    });

    return record;
  },

  async deleteRoom(id: string, actorName = "Admin"): Promise<void> {
    const list = readLocal<RoomRecord[]>(KEYS.rooms, SEED_ROOMS);
    writeLocal(
      KEYS.rooms,
      list.filter((r) => r.id !== id)
    );
    try {
      await gasPost("deleteRoom", { id });
    } catch (e) {
      console.warn("GAS deleteRoom sync failed:", e);
    }
    await this.appendAuditLog({
      id: `log-${Date.now()}`,
      created_at: nowIso(),
      user_name: actorName,
      action: "DELETE",
      table_name: "rooms",
      record_id: id,
      details: `Hapus kamar ${id}`,
    });
  },

  // SETTINGS
  async getSettings(): Promise<SettingsRecord> {
    try {
      const remote = await gasGet<SettingsRecord>("settings");
      if (remote) {
        writeLocal(KEYS.settings, remote);
        return remote;
      }
    } catch (e) {
      console.warn("GAS fallback to local settings:", e);
    }
    return readLocal<SettingsRecord>(KEYS.settings, SEED_SETTINGS);
  },

  async saveSettings(record: SettingsRecord, actorName = "Admin"): Promise<SettingsRecord> {
    writeLocal(KEYS.settings, record);
    try {
      await gasPost("saveSettings", record);
    } catch (e) {
      console.warn("GAS saveSettings sync failed:", e);
    }
    await this.appendAuditLog({
      id: `log-${Date.now()}`,
      created_at: nowIso(),
      user_name: actorName,
      action: "UPDATE",
      table_name: "settings",
      record_id: record.id,
      details: "Perbarui pengaturan website Wisma Eldorado",
    });
    return record;
  },

  // AUDIT LOGS
  async getAuditLogs(): Promise<AuditLogRecord[]> {
    try {
      const remote = await gasGet<AuditLogRecord[]>("auditLogs");
      if (remote) {
        writeLocal(KEYS.auditLogs, remote);
        return remote;
      }
    } catch (e) {
      console.warn("GAS fallback to local audit logs:", e);
    }
    return readLocal<AuditLogRecord[]>(KEYS.auditLogs, SEED_AUDIT_LOGS);
  },

  async appendAuditLog(entry: AuditLogRecord): Promise<void> {
    const list = readLocal<AuditLogRecord[]>(KEYS.auditLogs, SEED_AUDIT_LOGS);
    writeLocal(KEYS.auditLogs, [entry, ...list].slice(0, 200));
    try {
      await gasPost("appendAuditLog", entry);
    } catch {
      // Ignore if GAS is not configured
    }
  },

  // GOOGLE DRIVE FILE UPLOAD
  async uploadFileToDrive(file: File): Promise<string> {
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || "");
        const commaIdx = result.indexOf(",");
        resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
      };
      reader.onerror = () => reject(new Error("Gagal membaca file"));
      reader.readAsDataURL(file);
    });

    if (GAS_URL) {
      const res = await fetch(GAS_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "uploadFile",
          payload: {
            fileName: file.name,
            mimeType: file.type,
            base64,
          },
        }),
      });
      const json = await res.json();
      if (json.ok && json.url) return json.url as string;
    }

    // Local preview fallback (Data URL)
    return `data:${file.type};base64,${base64}`;
  },

  // FULL BACKUP EXPORT
  async exportBackupData() {
    const [bookings, rooms, settings, auditLogs] = await Promise.all([
      this.getBookings(),
      this.getRooms(),
      this.getSettings(),
      this.getAuditLogs(),
    ]);
    return {
      timestamp: nowIso(),
      source: GAS_URL ? "Google Apps Script (Spreadsheet & Drive)" : "LocalStorage",
      bookings,
      rooms,
      settings,
      auditLogs,
    };
  },
};
