import { User, Users } from "lucide-react";
import { products } from "../data/storeData";

export default function Products() {
  return (
    <section id="products" className="bg-[#071510] py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Our Collection
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            What We{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d080 100%)",
              }}
            >
              Stock
            </span>
          </h2>
          <p className="text-[#7a9e80] text-lg max-w-xl mx-auto">
            A curated selection of essentials and fashion-forward nightwear, all in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#0a1f0f] border border-[#1e4a24] rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <User size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Men's Category</h3>
                <p className="text-[#5a8a60] text-sm">Comfort, fit & performance</p>
              </div>
            </div>

            <div className="space-y-4">
              {products.mens.map((item) => (
                <div
                  key={item.name}
                  className="bg-[#0f2a14] rounded-xl p-4 border border-[#1e4a24] hover:border-[#c9a84c]/30 transition-colors"
                >
                  <p className="text-white font-medium mb-2">{item.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.brands.map((b) => (
                      <span
                        key={b}
                        className="text-xs bg-[#c9a84c]/10 border border-[#c9a84c]/20 text-[#c9a84c] px-2.5 py-1 rounded-full"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
              <p className="text-blue-300 text-sm font-semibold mb-1">Techdri Special</p>
              <p className="text-[#7a9e80] text-xs">
                Moisture Wicking & Performance Fabric technology for an active lifestyle.
              </p>
            </div>
          </div>

          <div className="bg-[#0a1f0f] border border-[#1e4a24] rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Users size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Women's Category</h3>
                <p className="text-[#5a8a60] text-sm">Designer styles & comfort wear</p>
              </div>
            </div>

            <div className="space-y-4">
              {products.womens.map((item) => (
                <div
                  key={item.name}
                  className="bg-[#0f2a14] rounded-xl p-4 border border-[#1e4a24] hover:border-[#c9a84c]/30 transition-colors"
                >
                  <p className="text-white font-medium mb-2">{item.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.brands.map((b) => (
                      <span
                        key={b}
                        className="text-xs bg-[#c9a84c]/10 border border-[#c9a84c]/20 text-[#c9a84c] px-2.5 py-1 rounded-full"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-rose-500/5 border border-rose-500/20 rounded-xl p-4">
              <p className="text-rose-300 text-sm font-semibold mb-1">Meety Special</p>
              <p className="text-[#7a9e80] text-xs">
                Designer Styles crafted with Soft-on-Skin fabrics — beauty meets comfort.
              </p>
            </div>

            <div className="mt-4 bg-[#c9a84c]/5 border border-[#c9a84c]/20 rounded-xl p-4">
              <p className="text-[#c9a84c] text-sm font-semibold mb-1">All Sizes Available</p>
              <p className="text-[#7a9e80] text-xs">
                S / M / L / XL / XXL stocked across most brands. Ask us on WhatsApp to confirm your size.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
