import { MapPin, Clock, ShieldCheck, ChevronDown } from "lucide-react";
import { storeInfo } from "../data/storeData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#071510]"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0f3320_0%,_#071510_70%)]"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 60px,
            #c9a84c 60px,
            #c9a84c 61px
          ), repeating-linear-gradient(
            90deg,
            transparent,
            transparent 60px,
            #c9a84c 60px,
            #c9a84c 61px
          )`,
        }}
        aria-hidden="true"
      />

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#c9a84c]/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-2 border-[#c9a84c]/60 overflow-hidden shadow-2xl shadow-[#c9a84c]/20">
              <img
                src="/logo.jpg"
                alt="Ahmed Bazaar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#c9a84c] rounded-full p-1.5">
              <ShieldCheck size={14} className="text-[#071510]" />
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
          <ShieldCheck size={12} />
          Authorized Retailer — 100% Genuine Brands
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4 leading-tight tracking-tight">
          Ahmed{" "}
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d080 50%, #c9a84c 100%)",
            }}
          >
            Bazaar
          </span>
        </h1>

        <p className="text-[#a3b89a] text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Mysuru's trusted destination for{" "}
          <span className="text-[#c9a84c] font-medium">premium innerwear & fancy nightwear</span>.
          Genuine brands. Expert sizing. Right in the heart of Meena Bazaar.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur border border-white/10 rounded-xl px-4 py-3 text-sm text-[#d4e8cc]">
            <MapPin size={16} className="text-[#c9a84c] shrink-0" />
            Meena Bazaar, Mysuru 570001
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur border border-white/10 rounded-xl px-4 py-3 text-sm text-[#d4e8cc]">
            <Clock size={16} className="text-[#c9a84c] shrink-0" />
            {storeInfo.hours}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {storeInfo.whatsapp.map((num, i) => (
            <a
              key={num}
              href={`https://wa.me/${num}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 font-semibold px-8 py-3.5 rounded-full transition-all duration-200 text-sm ${
                i === 0
                  ? "bg-[#c9a84c] hover:bg-[#b8953d] text-[#071510] shadow-lg shadow-[#c9a84c]/30 hover:shadow-xl hover:shadow-[#c9a84c]/40 hover:-translate-y-0.5"
                  : "bg-transparent border-2 border-[#c9a84c]/50 hover:border-[#c9a84c] text-[#c9a84c] hover:-translate-y-0.5"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {storeInfo.whatsappDisplay[i]}
            </a>
          ))}
        </div>
      </div>

      <a
        href="#brands"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#c9a84c]/60 hover:text-[#c9a84c] transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
