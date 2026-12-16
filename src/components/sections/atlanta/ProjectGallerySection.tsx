import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Maximize2, Tag } from "lucide-react";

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
    title: "Marietta French Provincial Estate",
    category: "warm-white",
    categoryLabel: "Warm White Architectural",
    location: "Marietta, GA",
    imageSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Warm white architectural roofline lighting on luxury mansion",
    accentColor: "#fef08a",
  },
  {
    id: "g2",
    title: "Alpharetta Craftsman Holiday Illumination",
    category: "christmas",
    categoryLabel: "Christmas Colors",
    location: "Alpharetta, GA",
    imageSrc: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Christmas red and green roofline lighting on residence",
    accentColor: "#ef4444",
  },
  {
    id: "g3",
    title: "Buckhead Modern Estate Front Elevation",
    category: "architectural",
    categoryLabel: "Front Elevation Detail",
    location: "Buckhead, Atlanta",
    imageSrc: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Front elevation architectural night lighting on luxury villa",
    accentColor: "#d4af37",
  },
  {
    id: "g4",
    title: "Sandy Springs 4th of July Celebration",
    category: "patriotic",
    categoryLabel: "Fourth of July Colors",
    location: "Sandy Springs, GA",
    imageSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Red white and blue roofline lighting for 4th of July",
    accentColor: "#3b82f6",
  },
  {
    id: "g5",
    title: "Milton Horse Country Game Day Spirit",
    category: "gameday",
    categoryLabel: "Game Day Lighting",
    location: "Milton, GA",
    imageSrc: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Atlanta game day red and gold roofline lighting on estate",
    accentColor: "#dc2626",
  },
  {
    id: "g6",
    title: "Johns Creek Custom RGB & Patio Accent",
    category: "rgb",
    categoryLabel: "Custom RGB Configurations",
    location: "Johns Creek, GA",
    imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Custom RGB roofline and patio accent lighting",
    accentColor: "#a855f7",
  },
  {
    id: "g7",
    title: "Roswell Modern Farmhouse Warm White",
    category: "warm-white",
    categoryLabel: "Warm White Architectural",
    location: "Roswell, GA",
    imageSrc: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Warm white accent lighting on gable rooflines",
    accentColor: "#fef08a",
  },
  {
    id: "g8",
    title: "Dunwoody Gated Estate Roofline Accent",
    category: "architectural",
    categoryLabel: "Front Elevation Detail",
    location: "Dunwoody, GA",
    imageSrc: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Subtle architectural roofline track lighting on luxury home",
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

  return (
    <section id="gallery" className="relative py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="font-script text-[length:var(--text-script)] text-[var(--primary-cta)] mb-1"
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
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat.id
                  ? "bg-[var(--primary-cta)] text-black shadow-lg scale-105"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-[var(--primary-cta)]/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: idx * 0.06 }}
              onClick={() => setSelectedImg(item)}
              className="group relative rounded-[var(--radius-card)] border border-border bg-card overflow-hidden cursor-pointer shadow-xl transition-all duration-500 hover:border-[var(--primary-cta)] hover:-translate-y-1.5"
            >
              {/* Image Container */}
              <div className="relative h-72 w-full overflow-hidden bg-black">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                />

                {/* Lighting Accent Top Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: item.accentColor }}
                />

                {/* Dark Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

                {/* Top Location Badge */}
                <div className="absolute top-3 left-3">
                  <span className="kit-label text-[10px] px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-foreground border border-white/10 flex items-center gap-1.5">
                    <Tag className="size-3 text-[var(--primary-cta)]" />
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-3 right-3 size-9 rounded-full bg-black/70 backdrop-blur-md flex items-center justify-center text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="size-4 text-[var(--primary-cta)]" />
                </div>

                {/* Bottom Title & Details */}
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="kit-label text-[var(--primary-cta)] block mb-1">
                    {item.location}
                  </span>
                  <h3 className="font-heading text-lg font-normal text-foreground leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call-to-Action Banner */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="mt-16 text-center bg-card border border-border rounded-3xl p-8 max-w-2xl mx-auto backdrop-blur-sm"
        >
          <p className="font-script text-[length:var(--text-script)] text-[var(--primary-cta)] mb-1">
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
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedImg(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#101218] rounded-3xl border border-border p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-4 right-4 size-9 rounded-full bg-black/70 text-foreground flex items-center justify-center hover:bg-black text-sm z-10"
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
                <span className="kit-label text-[var(--primary-cta)]">
                  {selectedImg.location} • {selectedImg.categoryLabel}
                </span>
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
