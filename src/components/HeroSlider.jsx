import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

// ✅ Import your 4 hero images
import hero1 from "../assets/hero1.jpg"
import hero2 from "../assets/hero2.jpg"
import hero3 from "../assets/hero3.jpg"
import hero4 from "../assets/hero4.jpg"

export default function HeroSlider() {
  // Array of hero images
  const images = [hero1, hero2, hero3, hero4]

  // Track current image index
  const [index, setIndex] = useState(0)

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [images.length])

  // Motion animation variants
  const variants = {
    enter: { x: "100%", opacity: 0 },
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeInOut" },
    },
    exit: {
      x: "-100%",
      opacity: 0,
      transition: { duration: 1, ease: "easeInOut" },
    },
  }

  return (
    <section
      className="relative w-screen overflow-hidden bg-black"
      style={{
        height: "75vh", // 👈 Increased from 60vh to 75vh
        minHeight: "500px",
        maxHeight: "800px",
      }}
    >
      {/* ✅ Image Slider */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full flex justify-center items-center bg-black"
        >
          <img
            src={images[index]}
            alt={`Slide ${index + 1}`}
            className="w-full h-full transition-all duration-700 ease-in-out"
            style={{
              objectFit: "cover", // fills full width beautifully
              objectPosition: "center center", // keeps outfit centered
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* ✅ Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* ✅ Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
        <h1
          className="font-serif text-5xl md:text-6xl font-light text-gold tracking-wide mb-3 drop-shadow-lg"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Savi’s Boutique
        </h1>
        <p
          className="text-cream/90 text-lg md:text-xl max-w-3xl leading-relaxed drop-shadow-md"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Discover elegance in every stitch — from exquisite blouse and dress
          patterns to bespoke lehengas and graceful sarees. We also offer
          premium handpicked materials for your custom designs.
        </p>
      </div>
    </section>
  )
}
