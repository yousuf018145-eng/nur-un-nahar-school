import type { GalleryImage } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import { useGalleryImages } from "@/hooks/useContent";
import { Image as ImageIcon, X, ZoomIn } from "lucide-react";
import { useState } from "react";

function LightboxModal({
  image,
  onClose,
}: {
  image: GalleryImage;
  onClose: () => void;
}) {
  return (
    <dialog
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4 m-0 max-w-full max-h-full w-full h-full border-0"
      data-ocid="gallery.dialog"
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      aria-label={image.title}
      open
    >
      <div
        className="relative bg-card rounded-lg shadow-xl max-w-3xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="বন্ধ করুন"
          className="absolute top-3 right-3 z-10 bg-card/90 border border-border rounded-full w-9 h-9 flex items-center justify-center hover:bg-muted transition-smooth"
          data-ocid="gallery.close_button"
        >
          <X className="w-4 h-4 text-foreground" />
        </button>
        <div className="bg-muted/30 min-h-64 flex items-center justify-center">
          {image.imageUrl ? (
            <img
              src={image.imageUrl}
              alt={image.title}
              className="w-full max-h-[70vh] object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 py-16 text-muted-foreground">
              <ImageIcon className="w-12 h-12" />
              <span className="text-sm">ছবি পাওয়া যায়নি</span>
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-display font-semibold text-lg text-foreground mb-1">
            {image.title}
          </h3>
          {image.description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {image.description}
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}

function GalleryCard({
  image,
  index,
  onSelect,
}: {
  image: GalleryImage;
  index: number;
  onSelect: (img: GalleryImage) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(image)}
      className="group relative block w-full aspect-square rounded-lg overflow-hidden bg-muted/30 border border-border shadow-subtle hover:border-primary/40 hover:shadow-md transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`ছবি দেখুন: ${image.title}`}
      data-ocid={`gallery.item.${index + 1}`}
    >
      {image.imageUrl ? (
        <img
          src={image.imageUrl}
          alt={image.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
          <ImageIcon className="w-10 h-10" />
        </div>
      )}
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-smooth flex flex-col items-center justify-end p-3">
        <div className="opacity-0 group-hover:opacity-100 transition-smooth flex items-center gap-1.5 mb-1">
          <ZoomIn className="w-4 h-4 text-white" />
          <span className="text-xs text-white font-medium">বড় করে দেখুন</span>
        </div>
        <p className="text-white text-xs font-medium line-clamp-1 opacity-0 group-hover:opacity-100 transition-smooth">
          {image.title}
        </p>
      </div>
    </button>
  );
}

export default function GalleryPage() {
  const { data: images, isLoading } = useGalleryImages();
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  return (
    <div data-ocid="gallery.page">
      {/* Page header */}
      <section
        className="bg-primary text-primary-foreground py-10"
        data-ocid="gallery.header.section"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <ImageIcon className="w-6 h-6" />
            <p className="text-sm font-medium opacity-80">
              বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
            </p>
          </div>
          <h1 className="text-3xl font-display font-bold">ফটো গ্যালারী</h1>
          <p className="mt-2 opacity-80 text-sm">
            বিদ্যালয়ের বিভিন্ন মুহূর্তের ছবিসমূহ
          </p>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="bg-background py-10">
        <div className="max-w-6xl mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : (images ?? []).length === 0 ? (
            <div
              className="text-center py-20 bg-muted/20 rounded-lg border border-border"
              data-ocid="gallery.empty_state"
            >
              <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-display font-semibold text-foreground mb-1">
                কোনো ছবি পাওয়া যায়নি
              </p>
              <p className="text-sm text-muted-foreground">
                এখনো কোনো ছবি যোগ করা হয়নি।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {(images ?? []).map((img, idx) => (
                <GalleryCard
                  key={String(img.id)}
                  image={img}
                  index={idx}
                  onSelect={setSelected}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <LightboxModal image={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
