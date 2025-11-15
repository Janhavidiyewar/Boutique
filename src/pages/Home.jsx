import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Image as ImageIcon } from "lucide-react";

const heroImages = [
  "/public/assets/dashboard/hero1.jpg",
  "/public/assets/dashboard/hero2.jpg",
  "/public/assets/dashboard/hero3.jpg",
  "/public/assets/dashboard/hero4.jpg",
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-serif">

      {/* Hero Section */}
      <div className="relative h-[85vh] overflow-hidden">
        <img
          src={heroImages[currentSlide]}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out opacity-90"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/40">
          <h1 className="text-5xl md:text-6xl font-light text-yellow-500 mb-6 drop-shadow-lg">
            Savi’s Boutique
          </h1>
          <p className="max-w-2xl text-lg md:text-xl px-6">
            Discover elegance in every stitch — from exquisite blouses and dresses
            to bespoke lehengas and sarees. Handcrafted with love and finesse.
          </p>
        </div>
      </div>

      {/* Highlights Strip */}
      <div className="bg-yellow-500 text-black py-3 text-center text-lg font-medium tracking-wide">
        ✂️ Custom Tailoring | 💎 Premium Fabrics | 🌸 Handcrafted Designs
      </div>

      {/* About Section */}
      <Section
        title="About Us"
        text="At Savi’s Boutique, we redefine luxury with exquisite craftsmanship and bespoke tailoring. Each outfit tells a story of grace, creativity, and individuality — designed to make you stand out with timeless beauty."
        buttonText="Learn More"
        buttonLink="/about"
        img="/public/assets/dashboard/about.jpg"
        reverse={false}
      />

      {/* Explore Section */}
      <Section
        title="Explore Our Collection"
        text="Discover a curated collection of boutique designs that blend timeless artistry with contemporary style. Explore our gallery to find stunning blouses, elegant dresses, and more."
        buttonText="View Gallery"
        buttonLink="/gallery"
        img="/public/assets/dashboard/explore.jpg"
        reverse={true}
      />

      {/* Contact Section */}
      <Section
        title="Contact Us"
        text="Have a question or want to place a custom order? We’d love to hear from you. Our team is always ready to help bring your vision to life."
        buttonText="Contact Us"
        buttonLink="/contact"
        img="/public/assets/dashboard/contact.jpg"
        reverse={false}
      />
    </div>
  );
}

function Section({ title, text, buttonText, buttonLink, img, reverse }) {
  return (
    <div
      className={`flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } items-center justify-between gap-10 py-16 px-10 border-b border-yellow-600`}
    >
      {/* Text Section */}
      <div className="md:w-1/2 space-y-5 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl text-yellow-500 font-semibold">
          {title}
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed">{text}</p>
        <Link
          to={buttonLink}
          className="inline-flex items-center gap-2 border border-yellow-500 text-yellow-500 px-4 py-2 rounded-md hover:bg-yellow-500 hover:text-black transition duration-300"
        >
          {buttonText === "Contact Us" ? <Mail size={18} /> : <ImageIcon size={18} />}
          {buttonText}
        </Link>
      </div>

      {/* SINGLE Image Section */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src={img}
          alt="fashion"
          className="w-[260px] md:w-[380px] h-[380px] object-cover rounded-lg shadow-lg hover:scale-105 transition-all duration-500"
        />
      </div>
    </div>
  );
}
