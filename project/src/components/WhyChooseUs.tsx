import { ShieldCheck, MessageCircle, MapPin, Camera, CheckCircle } from "lucide-react";
import { storeInfo } from "../data/storeData";

const reasons = [
  {
    icon: <ShieldCheck size={24} />,
    title: "Genuine Brands Only",
    desc: "No fakes, no first copies. Every product is 100% original, sourced from authorized distributors. Your trust is our reputation.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
  },
  {
    icon: <MessageCircle size={24} />,
    title: "Expert Sizing via WhatsApp",
    desc: "Not sure about sizes? Message us on WhatsApp and we'll guide you to the perfect fit. Personal service, every time.",
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
  {
    icon: <MapPin size={24} />,
    title: "Central Location",
    desc: "Right in the heart of Meena Bazaar, Mysuru. Easy to reach, easy to park. The hub of Mysore's shopping district.",
    color: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: <Camera size={24} />,
    title: "Photo Confirmation",
    desc: "We verify stock and send you a photo of the exact item before you confirm your order. No surprises, ever.",
    color: "text-rose-400",
    bg: "bg-rose-400/10 border-rose-400/20",
  },
];

const orderSteps = [
  { step: "01", title: "Message Us", desc: "Send your requirement on WhatsApp with size and brand." },
  { step: "02", title: "Stock Check", desc: "We verify stock and send you a photo of the exact item." },
  { step: "03", title: "Confirm Order", desc: "Review the photo and confirm. No payment until you're happy." },
  { step: "04", title: "Pick Up in 10 Min", desc: "Visit the store and pick up your ready order." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#0a1f0f] py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Why Ahmed Bazaar
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            The Ahmed Bazaar{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d080 100%)" }}
            >
              Difference
            </span>
          </h2>
          <p className="text-[#7a9e80] text-lg max-w-xl mx-auto">
            We're not just another shop. We are your trusted partner for quality innerwear
            in Mysuru.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="bg-[#071510] border border-[#1e4a24] hover:border-[#c9a84c]/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#c9a84c]/5"
            >
              <div
                className={`w-12 h-12 rounded-xl ${r.bg} border flex items-center justify-center ${r.color} mb-4`}
              >
                {r.icon}
              </div>
              <h3 className="text-white font-bold text-base mb-2">{r.title}</h3>
              <p className="text-[#6a8a70] text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#071510] border border-[#1e4a24] rounded-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              How WhatsApp Ordering Works
            </h3>
            <p className="text-[#7a9e80] text-sm max-w-md mx-auto">
              Our WhatsApp process ensures you get exactly what you want before you even leave home.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {orderSteps.map((s, i) => (
              <div key={s.step} className="relative">
                {i < orderSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-[#c9a84c]/40 to-transparent -translate-y-px z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full bg-[#c9a84c]/10 border-2 border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] font-bold text-sm mb-4">
                    {s.step}
                  </div>
                  <h4 className="text-white font-semibold mb-2">{s.title}</h4>
                  <p className="text-[#6a8a70] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {storeInfo.whatsapp.map((num, i) => (
              <a
                key={num}
                href={`https://wa.me/${num}?text=Hi%20Ahmed%20Bazaar%2C%20I%20would%20like%20to%20check%20stock%20for%20a%20product.`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-full transition-all duration-200 text-sm ${
                  i === 0
                    ? "bg-[#c9a84c] hover:bg-[#b8953d] text-[#071510]"
                    : "border border-[#c9a84c]/50 hover:border-[#c9a84c] text-[#c9a84c]"
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {storeInfo.whatsappDisplay[i]}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-[#0f2a14] via-[#071510] to-[#0f2a14] border border-[#1e4a24] rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle size={22} />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-white font-semibold">Our Order Verification Promise</p>
              <p className="text-[#6a8a70] text-sm mt-1">
                "Once you message us on WhatsApp, we verify stock and send you a photo of the item before you confirm."
                — No payment surprises. No wasted trips.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
