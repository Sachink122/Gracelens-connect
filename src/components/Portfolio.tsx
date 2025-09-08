import { useState } from "react";
import wedding1 from "@/assets/wedding-1.jpg";
import wedding2 from "@/assets/wedding-2.jpg";
import wedding3 from "@/assets/wedding-3.jpg";
import wedding4 from "@/assets/wedding-4.jpg";
import wedding5 from "@/assets/wedding-5.jpg";
import wedding6 from "@/assets/wedding-6.jpg";
import wedding7 from "@/assets/wedding-7.jpg";
import wedding8 from "@/assets/wedding-8.jpg";

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: wedding1, caption: "Wedding Ceremony" },
    { src: wedding2, caption: "Candid Moments" },
    { src: wedding3, caption: "Wedding Details" },
    { src: wedding4, caption: "Bridal Portrait" },
    { src: wedding5, caption: "Reception Dance" },
    { src: wedding6, caption: "Ceremony Walk" },
    { src: wedding7, caption: "Wedding Bouquet" },
    { src: wedding8, caption: "Sunset Portrait" },
  ];

  const openLightbox = (src: string) => {
    setSelectedImage(src);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <section id="portfolio" className="p-6 lg:p-8">
      <h2 className="text-2xl font-bold mb-6">Portfolio</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(image.src)}
          >
            <img
              src={image.src}
              alt={image.caption}
              className="w-full h-64 object-cover photo-hover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur-sm px-3 py-2 rounded-lg font-semibold text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {image.caption}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 lightbox-overlay flex items-center justify-center p-5 z-50"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-5 right-5 text-white text-2xl hover:text-accent transition-colors"
            onClick={closeLightbox}
          >
            ✕
          </button>
          <img
            src={selectedImage}
            alt="Portfolio preview"
            className="max-w-[92vw] max-h-[88vh] rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default Portfolio;