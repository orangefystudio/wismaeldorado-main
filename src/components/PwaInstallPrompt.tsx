import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Share, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WismaEmblem } from "@/components/BrandLogo";
import { useLanguage } from "@/contexts/LanguageContext";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "wisma_eldorado_pwa_dismissed";

export const PwaInstallPrompt = () => {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const isAdminRoute = pathname.startsWith("/admin");

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (dismissed) return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) return;

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    // Detect iOS Safari
    const ua = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    const isSafari = /safari/.test(ua) && !/crios|fxios|edgios/.test(ua);
    if (isIos && isSafari) {
      const timer = window.setTimeout(() => setShowIosHint(true), 2000);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      };
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setDeferredPrompt(null);
    setShowIosHint(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage error
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      handleDismiss();
    }
  };

  const isVisible =
    isAdminRoute && !dismissed && (Boolean(deferredPrompt) || showIosHint);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-20 lg:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50"
        >
          <div className="bg-[#0B1B2E] text-white border border-[#C59B33]/40 rounded-2xl p-4 shadow-2xl flex items-center gap-3.5">
            <WismaEmblem className="w-9 h-10 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-heading font-semibold leading-tight">
                {lang === "id"
                  ? "Install Aplikasi Admin"
                  : "Install Admin App"}
              </p>
              {showIosHint ? (
                <p className="text-xs text-white/75 mt-1 leading-snug flex items-center gap-1 flex-wrap">
                  <span>{lang === "id" ? "Ketuk" : "Tap"}</span>
                  <Share className="w-3.5 h-3.5 text-[#C59B33] inline" />
                  <span>
                    {lang === "id"
                      ? "lalu pilih 'Add to Home Screen'"
                      : "then 'Add to Home Screen'"}
                  </span>
                </p>
              ) : (
                <p className="text-xs text-white/70 mt-0.5">
                  {lang === "id"
                    ? "Kelola kamar & pemesanan lebih praktis di HP"
                    : "Manage rooms & bookings easily on your phone"}
                </p>
              )}
            </div>
            {deferredPrompt && (
              <Button
                size="sm"
                onClick={handleInstall}
                className="bg-[#C59B33] hover:bg-[#b58c2b] text-[#0B1B2E] font-semibold rounded-xl h-9 px-3.5 flex-shrink-0"
              >
                <Download className="w-3.5 h-3.5 mr-1.5" />
                Install
              </Button>
            )}
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Tutup"
              className="p-1 text-white/60 hover:text-white rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
