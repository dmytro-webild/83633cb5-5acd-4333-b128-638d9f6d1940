import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";

export interface GalleryItem {
  id: string;
  title: string;
  category: "warm-white" | "christmas" | "patriotic" | "gameday" | "rgb" | "architectural";
  categoryLabel: string;
  location: string;
  imageSrc: string;
  imageAlt: string;
  accentColor: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Chick-fil-a",
    category: "warm-white",
    categoryLabel: "",
    location: "",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797605297351-slznc0r2.jpg",
    imageAlt: "View from the ceiling of decorated celebration hall with round tables",
    accentColor: "#fef08a",
  },
  {
    id: "g2",
    title: "Alpharetta Craftsman Holiday Illumination",
    category: "christmas",
    categoryLabel: "Christmas Colors",
    location: "Alpharetta, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797611661127-wdgylx1v.jpg",
    imageAlt: "Christmas red and green roofline lighting on residence",
    accentColor: "#ef4444",
  },
  {
    id: "g3",
    title: "Buckhead Modern Estate Front Elevation",
    category: "architectural",
    categoryLabel: "Front Elevation Detail",
    location: "Buckhead, Atlanta",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797611714616-gys0i6go.jpg",
    imageAlt: "Beautiful castle architecture",
    accentColor: "#d4af37",
  },
  {
    id: "g4",
    title: "Sandy Springs 4th of July Celebration",
    category: "patriotic",
    categoryLabel: "Fourth of July Colors",
    location: "Sandy Springs, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797611618344-rj0q345x.jpg",
    imageAlt: "Red white and blue roofline lighting for 4th of July",
    accentColor: "#3b82f6",
  },
  {
    id: "g5",
    title: "Milton Horse Country Game Day Spirit",
    category: "gameday",
    categoryLabel: "Game Day Lighting",
    location: "Milton, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797611555576-s07milpu.jpg",
    imageAlt: "Beautiful castle architecture",
    accentColor: "#dc2626",
  },
  {
    id: "g6",
    title: "Johns Creek Custom RGB & Patio Accent",
    category: "rgb",
    categoryLabel: "Custom RGB Configurations",
    location: "Johns Creek, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797611512251-q01nw7a9.jpg",
    imageAlt: "Beautiful luxury chair with umbrella deck and pool resort",
    accentColor: "#a855f7",
  },
  {
    id: "g7",
    title: "Roswell Modern Farmhouse Warm White",
    category: "warm-white",
    categoryLabel: "Warm White Architectural",
    location: "Roswell, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797611417458-7z6eay1b.jpg",
    imageAlt: "City background panoramic view",
    accentColor: "#fef08a",
  },
  {
    id: "g8",
    title: "Dunwoody Gated Estate Roofline Accent",
    category: "architectural",
    categoryLabel: "Front Elevation Detail",
    location: "Dunwoody, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797611379874-ht2auzww.webp",
    imageAlt: "Subtle architectural roofline track lighting on luxury home",
    accentColor: "#d4af37",
  },
  {
    id: "g9",
    title: "Smyrna Colonial Roofline Accent",
    category: "warm-white",
    categoryLabel: "Warm White Architectural",
    location: "Smyrna, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797613221558-lcvi425l.jpg",
    imageAlt: "Couple embracing each other while outdoors at night",
    accentColor: "#fef08a",
  },
  {
    id: "g10",
    title: "Cumming Lake Estate Holiday Illumination",
    category: "christmas",
    categoryLabel: "Christmas Colors",
    location: "Cumming, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797614715271-nb3309rw.jpg",
    imageAlt: "festive red and green christmas roofline lights on modern estate house at night",
    accentColor: "#ef4444",
  },
  {
    id: "g11",
    title: "Suwanee Architectural Soffit Accent",
    category: "architectural",
    categoryLabel: "Front Elevation Detail",
    location: "Suwanee, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797614652736-xcyp888y.jpg",
    imageAlt: "Couple embracing each other while outdoors at night",
    accentColor: "#d4af37",
  },
  {
    id: "g12",
    title: "East Cobb Game Day Team Colors",
    category: "gameday",
    categoryLabel: "Game Day Lighting",
    location: "East Cobb, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797614618985-52b7cjo0.jpg",
    imageAlt: "house roofline decorated with bold red and black LED party lights at dusk",
    accentColor: "#dc2626",
  },
  {
    id: "g13",
    title: "Vinings Executive Estate Custom RGB",
    category: "rgb",
    categoryLabel: "Custom RGB Configurations",
    location: "Vinings, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797614587726-d5bvjpus.jpg",
    imageAlt: "Beautiful mature woman having a fun time",
    accentColor: "#a855f7",
  },
  {
    id: "g14",
    title: "Peachtree Corners Patriotic Display",
    category: "patriotic",
    categoryLabel: "Fourth of July Colors",
    location: "Peachtree Corners, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797614488345-zg7jcy5w.jpg",
    imageAlt: "Futuristic casino architecture",
    accentColor: "#3b82f6",
  },
  {
    id: "g15",
    title: "Kennesaw Craftsman Soft White Soffit",
    category: "warm-white",
    categoryLabel: "Warm White Architectural",
    location: "Kennesaw, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797614419442-6iy1m8wc.jpg",
    imageAlt: "Lifestyle scene from community showing care and support from people",
    accentColor: "#fef08a",
  },
  {
    id: "g16",
    title: "Canton Farmhouse Festive Roofline",
    category: "christmas",
    categoryLabel: "Christmas Colors",
    location: "Canton, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797613558643-jyj4e0s6.jpg",
    imageAlt: "Dark style christmas celebration scene with horror setting",
    accentColor: "#ef4444",
  },
  {
    id: "g17",
    title: "Sandy Springs Villa Custom RGB Scene",
    category: "rgb",
    categoryLabel: "Custom RGB Configurations",
    location: "Sandy Springs, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797613483036-rzfcmn2g.png",
    imageAlt: "Beautiful dreamy aesthetic landscape",
    accentColor: "#a855f7",
  },
  {
    id: "g18",
    title: "Woodstock Ridge Estate Front Elevation",
    category: "architectural",
    categoryLabel: "Front Elevation Detail",
    location: "Woodstock, GA",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NWnXfgQA7QasvNktzxoIdypFry/uploaded-1797613309530-k82bucfz.jpg",
    imageAlt: "Luxurious villa with modern architectural design",
    accentColor: "#d4af37",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Completed Jobs" },
  { id: "warm-white", label: "Warm White Architectural" },
  { id: "christmas", label: "Christmas & Holidays" },
  { id: "patriotic", label: "4th of July" },
  { id: "gameday", label: "Game Day" },
  { id: "rgb", label: "Custom RGB" },
  { id: "architectural", label: "Front Elevations" },
];

export default function ProjectGallerySection() {
  const reduce = useReducedMotion();
  const ease = [0.19, 1, 0.22, 1] as const;
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedImg, setSelectedImg] = useState<GalleryItem | null>(null);

  const filteredItems = activeTab === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  const carouselItems: LiquidGlassItem[] = filteredItems.map((item) => ({
    id: item.id,
    image: item.imageSrc,
    title: item.title,
    subtitle: [item.location, item.categoryLabel].filter(Boolean).join(" • "),
    alt: item.imageAlt,
    category: item.category,
    categoryLabel: item.categoryLabel,
    location: item.location,
    accentColor: item.accentColor,
  }));

  const handleItemClick = (lgItem: LiquidGlassItem) => {
    const original = GALLERY_ITEMS.find((g) => g.id === lgItem.id || g.title === lgItem.title);
    if (original) {
      setSelectedImg(original);
    }
  };

  return (
    <section id="gallery" className="relative py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="font-mono text-xs uppercase font-bold tracking-[0.22em] text-[var(--primary-cta)] mb-2"
          >
            Visual Portfolio
          </motion.p>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="font-heading text-[length:var(--text-h2)] font-normal uppercase tracking-tight text-balance mb-4"
          >
            PROJECT GALLERY
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.2 }}
            className="text-muted-foreground text-[length:var(--text-body-lg)] text-balance leading-relaxed font-light"
          >
            Browse real completed permanent lighting installations on upscale homes throughout North Atlanta, Marietta, Cobb County, Buckhead, and Alpharetta.
          </motion.p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat.id
                  ? "bg-[var(--primary-cta)] text-white shadow-lg scale-105 font-semibold"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-[var(--primary-cta)]/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Liquid Glass Interactive Carousel */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="mb-14"
        >
          <LiquidGlassCarousel
            key={activeTab}
            items={carouselItems}
            onItemClick={handleItemClick}
            lensColor="var(--primary-cta)"
          />
        </motion.div>

        {/* Call-to-Action Banner */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="text-center bg-card border border-border rounded-3xl p-8 max-w-2xl mx-auto backdrop-blur-sm shadow-sm"
        >
          <p className="font-mono text-xs uppercase font-bold tracking-[0.22em] text-[var(--primary-cta)] mb-2">
            Custom Home Preview
          </p>
          <h3 className="font-heading text-[length:var(--text-h3)] font-normal uppercase mb-3">Want to See How Your Home Would Look?</h3>
          <p className="text-xs text-muted-foreground mb-6 font-light leading-relaxed">
            Contact our team for a free on-site estimate and custom digital lighting preview of your home's roofline.
          </p>
          <a href="/contact" className="btn-primary">
            <span className="btn-label">Request a Free Home Estimate</span>
          </a>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedImg(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-card rounded-3xl border border-border p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-4 right-4 size-9 rounded-full bg-stone-900/70 text-white flex items-center justify-center hover:bg-stone-900 text-sm z-10 border border-white/10"
            >
              ✕
            </button>
            <img
              src={selectedImg.imageSrc}
              alt={selectedImg.imageAlt}
              className="w-full h-auto max-h-[70vh] object-cover rounded-2xl mb-4"
            />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-2">
              <div>
                {[selectedImg.location, selectedImg.categoryLabel].filter(Boolean).length > 0 && (
                  <span className="kit-label text-[var(--primary-cta)]">
                    {[selectedImg.location, selectedImg.categoryLabel].filter(Boolean).join(" • ")}
                  </span>
                )}
                <h4 className="font-heading text-xl font-normal text-foreground">
                  {selectedImg.title}
                </h4>
              </div>
              <a href="/contact" className="btn-primary min-h-[2.75rem] text-xs">
                <span className="btn-label">Get Estimate for Similar House</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
