import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function CategoryPage() {
  const { type } = useParams();
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const folderPath = `/assets/${type}`;
    const foundImages = [];

    for (let i = 1; i <= 200; i++) {
      const path = `${folderPath}/${type}${i}.jpg`;
      const img = new Image();
      img.src = path;
      img.onload = () => foundImages.push(path);
    }

    const timer = setTimeout(() => {
      const unique = [...new Set(foundImages)];
      setImages(unique);
    }, 800);

    return () => clearTimeout(timer);
  }, [type]);

  const openImage = (img, index) => {
    setSelectedImage(img);
    setCurrentIndex(index);
  };

  const closeImage = () => setSelectedImage(null);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setSelectedImage(images[(currentIndex + 1) % images.length]);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setSelectedImage(images[(currentIndex - 1 + images.length) % images.length]);
  };

  return (
    <section className="min-h-screen bg-black text-[#d4af37] py-10 px-5">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl font-serif mb-6 capitalize">{type} Designs</h1>

        {images.length === 0 ? (
          <p className="text-gray-400">
            No Images Found <br />
            Please add images inside <code>public/assets/{type}/</code>
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl cursor-pointer border border-[#d4af37]/30 hover:scale-[1.03] transition"
                onClick={() => openImage(img, index)}
              >
                <img
                  src={img}
                  alt={`${type}-${index + 1}`}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}

        <Link
          to="/gallery"
          className="inline-block mt-10 text-[#d4af37] border border-[#d4af37]/50 px-6 py-2 rounded-lg hover:bg-[#d4af37] hover:text-black transition"
        >
          ← Back to Gallery
        </Link>
      </div>

      {/* Image Lightbox / Popup */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <button
            onClick={closeImage}
            className="absolute top-6 right-6 text-white text-3xl hover:text-[#d4af37]"
          >
            <X size={36} />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-6 text-white text-4xl hover:text-[#d4af37]"
          >
            <ChevronLeft size={40} />
          </button>

          <img
            src={selectedImage}
            alt="full-view"
            className="max-w-[90%] max-h-[80%] rounded-lg shadow-lg"
          />

          <button
            onClick={nextImage}
            className="absolute right-6 text-white text-4xl hover:text-[#d4af37]"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  );
}
