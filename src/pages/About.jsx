import ownerImg from "../../public/owner.jpg"

export default function About() {
  return (
    <section className="relative min-h-screen bg-black text-cream flex flex-col md:flex-row items-center justify-center px-8 md:px-20 py-16 md:py-0 overflow-hidden">

      {/* ✨ Left Side: Boutique Description */}
      <div className="md:w-1/2 w-full flex flex-col justify-center text-left space-y-6 md:pr-12">
        <h2
          className="text-5xl md:text-6xl font-serif text-gold mb-4 tracking-wide"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          About Savi’s Boutique
        </h2>

        <p
          className="text-lg leading-relaxed text-cream/90"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          At <span className="text-gold font-medium">Savi’s Boutique</span>, we
          redefine luxury through exquisite craftsmanship, timeless design,
          and bespoke tailoring. Every outfit we create — whether an elegant
          blouse, a graceful saree, or a royal lehenga — carries the mark of
          artistry and individuality.
          <br />
          <br />
          Our designs blend traditional aesthetics with modern silhouettes,
          ensuring every client experiences unmatched sophistication. We
          source premium fabrics and embellishments that highlight your
          personality and enhance your beauty.
          <br />
          <br />
          Savi’s Boutique is more than just fashion — it’s a celebration of
          grace, creativity, and confidence.
        </p>
      </div>

      {/* ✨ Right Side: Owner Image */}
      <div className="md:w-1/2 w-full mt-12 md:mt-0 flex justify-center relative">
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute -inset-2 rounded-full bg-gold/20 blur-3xl opacity-50 animate-pulse"></div>

          {/* Owner Image */}
          <img
            src={ownerImg}
            alt="Owner - Savita R. Diyewar"
            className="w-96 h-96 object-cover rounded-2xl border-[3px] border-gold shadow-[0_0_40px_rgba(199,167,108,0.4)] relative z-10"
          />
        </div>
      </div>

      {/* ✨ Decorative background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-70 pointer-events-none"></div>
    </section>
  )
}
