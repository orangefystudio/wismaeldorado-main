import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gasClient, type SettingsRecord } from "@/lib/gasClient";

interface SettingsContextValue {
  settings: SettingsRecord;
  refreshSettings: () => Promise<void>;
  setSettingsState: (next: SettingsRecord) => void;
}

const DEFAULT_SETTINGS: SettingsRecord = {
  id: "default-settings",
  updated_at: "2026-12-27T00:00:00.000Z",
  site_title: "Wisma Eldorado | Penginapan Murah di Waingapu, Sumba Timur",
  site_description:
    "Penginapan dengan 6 kamar ber-AC yang bersih, tenang, dan mudah dijangkau di Kota Waingapu, Sumba Timur. Mulai Rp250.000/malam.",
  seo_keywords:
    "penginapan di waingapu, penginapan murah di waingapu, hotel waingapu, penginapan sumba timur, wisma sumba, wisma eldorado waingapu",
  hero_title: "Wisma Eldorado Waingapu",
  contact_phone: "+62 812-3456-7890",
  whatsapp_number: "6281234567890",
  contact_email: "info@wismaeldorado.com",
  contact_address:
    "Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, Nusa Tenggara Tim.",
  logo_url: "/WismaEldorado-logo.png",
  hero_image_url: "",
  about_description:
    "Terletak di Jl. Matawai Amahu No.23, Kambajawa, Wisma Eldorado menyediakan 6 kamar ber-AC yang rapi dan terawat.",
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

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<SettingsRecord>(DEFAULT_SETTINGS);

  const refreshSettings = async () => {
    try {
      const loaded = await gasClient.getSettings();
      setSettings({ ...DEFAULT_SETTINGS, ...loaded });
    } catch {
      // Keep default settings
    }
  };

  useEffect(() => {
    void refreshSettings();
  }, []);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        refreshSettings,
        setSettingsState: setSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return ctx;
};
