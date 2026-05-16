import type { ReactNode } from "react";
import { ShieldCheck, Zap, Star } from "lucide-react";
import { brands } from "../data/storeData";

const categoryIcons: Record<string, ReactNode> = {
  "Men's Essentials": <ShieldCheck size={14} />,
  "Men's Performance": <Zap size={14} />,
  "Women's Fancy Wear": <Star size={14} />,
  "Women's Essentials": <ShieldCheck size={14} />,
};

const categoryColors: Record<string, string> = {
  "Men's Essentials": "text-blue-400 bg-blue-400/10 border-blue-400/20",
  "Men's Performance": "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  "Women's Fancy Wear": "text-rose-400 bg-rose-400/10 border-rose-400/20",
  "Women's Essentials": "text-amber-400 bg-amber-400/10 border-amber-400/20",
};

export default function Brands() {
  return (
    <section id="brands" className="bg-[#0a1f0f] py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            <ShieldCheck size={12} />
            Authorized Seller
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our Premium{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d080 100%)",
              }}
            >
              Brand Partners
            </span>
          </h2>
          <p className="text-[#7a9e80] text-lg max-w-2xl mx-auto">
            Every product we sell is 100% original, sourced directly from authorized distributors.
            No fakes. No first copies. Your trust is our guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="group bg-[#0f2a14] border border-[#1e4a24] hover:border-[#c9a84c]/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#c9a84c]/10"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#c9a84c] transition-colors">
                    {brand.name}
                  </h3>
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border mt-2 ${
                      categoryColors[brand.category] || "text-[#c9a84c] bg-[#c9a84c]/10 border-[#c9a84c]/20"
                    }`}
                  >
                    {categoryIcons[brand.category]}
                    {brand.category}
                  </div>
                </div>
                {brand.logo ? (
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-[#c9a84c]/40 flex items-center justify-center p-2 shrink-0 shadow-lg shadow-[#c9a84c]/10">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 border-2 border-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] shrink-0 shadow-lg shadow-[#c9a84c]/5">
                    <ShieldCheck size={24} />
                  </div>
                )}
              </div>
              <p className="text-[#7a9e80] text-sm leading-relaxed">{brand.highlight}</p>
              <div className="mt-4 pt-4 border-t border-[#1e4a24] flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#4ade80]" />
                <span className="text-xs text-[#5a8a60]">Authorized Stock Available</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-[#c9a84c]/10 via-[#c9a84c]/5 to-[#c9a84c]/10 border border-[#c9a84c]/20 rounded-2xl p-8 text-center">
          <p className="text-[#c9a84c] font-semibold text-lg mb-2">100% Authenticity Guarantee</p>
          <p className="text-[#7a9e80] text-sm max-w-xl mx-auto">
            Ahmed Bazaar is an authorized retailer for all listed brands. Every product comes
            with original brand tags and packaging, giving you complete peace of mind.
          </p>
        </div>
      </div>
    </section>
  );
}
