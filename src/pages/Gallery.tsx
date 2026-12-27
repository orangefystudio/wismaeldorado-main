import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Expand } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FadeInView, HOTEL_EASE } from "@/components/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslations } from "@/lib/translations";
import heroImage from "@/assets/hero-guesthouse.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import roomTwin from "@/assets/room-twin.jpg";
import lobbyImage from "@/assets/lobby.jpg";

type CategoryKey = "all" | "rooms" | "facilities" | "exterior";

interface GalleryItem {
  src: string;
  alt: string;
  categoryKey: Exclude<CategoryKey, "all">;
  categoryLabel: string;
  span?: string;
}

const Gallery = () => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  const galleryImages: GalleryItem[] = [
    {
      src: heroImage,
      alt: t.galleryPage.captions[0],
      categoryKey: "exterior",
      categoryLabel: t.galleryPage.categories.exterior,
      span: "md:col-span-2",
    },
    {
      src: roomDeluxe,
      alt: t.galleryPage.captions[1],
      categoryKey: "rooms",
      categoryLabel: t.galleryPage.categories.rooms,
    },
    {
      src: lobbyImage,
      alt: t.galleryPage.captions[2],
      categoryKey: "facilities",
      categoryLabel: t.galleryPage.categories.facilities,
    },
    {
      src: roomStandard,
      alt: t.galleryPage.captions[3],
      categoryKey: "rooms",
      categoryLabel: t.galleryPage.categories.rooms,
    },
    {
      src: roomTwin,
      alt: t.galleryPage.captions[4],
      categoryKey: "rooms",
      categoryLabel: t.galleryPage.categories.rooms,
    },
  ];

  const categories: { key: CategoryKey; label: string }[] = [
    { key: "all", label: t.galleryPage.categories.all },
    { key: "rooms", label: t.galleryPage.categories.rooms },
    { key: "facilities", label: t.galleryPage.categories.facilities },
    { key: "exterior", label: t.galleryPage.categories.exterior },
  ];

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.categoryKey === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Page Header */}
      <section className="pt-28 pb-10 bg-secondary/50 border-b border-border/70">
        <FadeInView className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight mb-3">
            {t.galleryPage.title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.galleryPage.subtitle}
          </p>

          {/* Category Filter */}
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-xl bg-background border border-border mt-7">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === category.key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </FadeInView>
      </section>

      {/* Bento Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  layout
                  key={`${image.categoryKey}-${index}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: HOTEL_EASE }}
                  onClick={() => setSelectedImage(image)}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-md transition-shadow border border-border/70 ${
                    activeCategory === "all" && image.span ? image.span : ""
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14171A]/85 via-[#14171A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                    <div className="flex justify-end">
                      <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                    <div>
                      <span className="text-accent text-xs uppercase tracking-[0.2em] font-semibold mb-1.5 block">
                        {image.categoryLabel}
                      </span>
                      <h2 className="text-white text-lg font-heading font-semibold">
                        {image.alt}
                      </h2>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-[#14171A]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close photo"
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="text-center mt-4 text-white">
                <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
                  {selectedImage.categoryLabel}
                </span>
                <p className="text-lg font-heading mt-1">{selectedImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Gallery;
