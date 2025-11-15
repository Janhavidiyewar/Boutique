import { Link } from "react-router-dom";

const categories = [
  {
    name: "Blouse Designs",
    path: "blouse",
    image: "/assets/blouse/blouse1.jpg",
    icon: "✨",
  },
  {
    name: "Dress Designs",
    path: "dress",
    image: "/assets/dress/dress1.jpg",
    icon: "👗",
  },
  {
    name: "One Piece Designs",
    path: "onepiece",
    image: "/assets/onepiece/onepiece1.jpg",
    icon: "💃",
  },
  {
    name: "Lehenga Designs",
    path: "lehenga",
    image: "/assets/lehenga/lehenga1.jpg",
    icon: "👑",
  },
];

export default function Gallery() {
  return (
    <section className="min-h-screen bg-black text-center text-gold px-6 py-16">
      <h1 className="text-5xl font-serif mb-4">Gallery</h1>
      <p className="text-gray-400 mb-12">
        Explore our elegant blouse, dress, one-piece, and lehenga designs.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
        {categories.map((cat) => (
          <Link
            to={`/gallery/${cat.path}`}
            key={cat.path}
            className="group relative w-60 h-60 rounded-2xl overflow-hidden border border-gold hover:scale-105 transition-transform duration-300"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
              <span className="text-3xl">{cat.icon}</span>
              <h2 className="text-lg mt-2 font-semibold">{cat.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
