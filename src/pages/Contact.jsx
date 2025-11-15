import { Mail, Phone, MapPin, User, Home } from "lucide-react";

export default function Contact() {
  return (
    <section className="min-h-screen bg-black text-[#d4af37] flex flex-col items-center justify-center py-10 px-6">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-serif mb-3">Contact Us</h1>
        <p className="text-gray-400">
          We'd love to hear from you — get in touch for custom orders or inquiries.
        </p>
      </div>

      <div className="max-w-2xl w-full bg-[#111] border border-[#d4af37]/30 rounded-2xl shadow-lg p-8 space-y-6">
        <div className="flex items-center space-x-3">
          <User size={24} className="text-[#d4af37]" />
          <p>
            <span className="font-semibold text-[#d4af37]">Owner:</span>{" "}
            <span className="text-gray-300">Savita R Diyewar</span>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Mail size={24} className="text-[#d4af37]" />
          <p>
            <span className="font-semibold text-[#d4af37]">Email:</span>{" "}
            <a
              href="mailto:savitadiyewar045@gmail.com"
              className="text-gray-300 hover:text-[#d4af37] transition"
            >
              savitadiyewar045@gmail.com
            </a>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Phone size={24} className="text-[#d4af37]" />
          <p>
            <span className="font-semibold text-[#d4af37]">Mobile:</span>{" "}
            <span className="text-gray-300">9766265470 / 9168204853</span>
          </p>
        </div>

        <div className="flex items-start space-x-3">
          <Home size={24} className="text-[#d4af37] mt-1" />
          <p>
            <span className="font-semibold text-[#d4af37]">Address:</span>{" "}
            <span className="text-gray-300">
              Plot No. 46, Subhash Nagar, Jaitala Road, Nagpur, Maharashtra - 440022
            </span>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <MapPin size={24} className="text-[#d4af37]" />
          <p>
            <span className="font-semibold text-[#d4af37]">Location:</span>{" "}
            <a
              href="https://maps.app.goo.gl/jLcBL7uEtyPnq2jr8?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#d4af37] underline transition"
            >
              Open in Google Maps
            </a>
          </p>
        </div>
      </div>

      <p className="text-gray-500 mt-10 text-center">
        For custom orders and appointments, please call or email us anytime.
      </p>
    </section>
  );
}
