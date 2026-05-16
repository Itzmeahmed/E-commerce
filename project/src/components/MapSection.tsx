import { MapPin, Clock, Navigation } from "lucide-react";
import { storeInfo } from "../data/storeData";

export default function MapSection() {
  const mapsQuery = encodeURIComponent("Ahmed Bazaar Meena Bazaar Mysuru Karnataka");
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
  const embedUrl = `https://maps.google.com/maps?q=${mapsQuery}&output=embed&z=16`;

  return (
    <section id="contact" className="bg-[#0a1f0f] py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Find Us
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Visit Us in{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d080 100%)" }}
            >
              Meena Bazaar
            </span>
          </h2>
          <p className="text-[#7a9e80] text-lg max-w-xl mx-auto">
            Located at the heart of Mysuru's most vibrant shopping district. Easy to find, easier to love.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-[#1e4a24] shadow-2xl">
            <iframe
              title="Ahmed Bazaar Location"
              src={embedUrl}
              width="100%"
              height="400"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(120deg) brightness(0.8)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="bg-[#071510] border border-[#1e4a24] rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Address</p>
                  <p className="text-[#7a9e80] text-sm leading-relaxed">{storeInfo.address}</p>
                  <p className="text-[#5a8a60] text-xs mt-1">{storeInfo.landmark}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#071510] border border-[#1e4a24] rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-400/10 border border-blue-400/20 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Store Hours</p>
                  <p className="text-[#7a9e80] text-sm">{storeInfo.hours}</p>
                  <p className="text-[#5a8a60] text-xs mt-1">{storeInfo.days}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#071510] border border-[#1e4a24] rounded-2xl p-6">
              <p className="text-white font-semibold mb-3">Contact on WhatsApp</p>
              <div className="flex flex-col gap-3">
                {storeInfo.whatsapp.map((num, i) => (
                  <a
                    key={num}
                    href={`https://wa.me/${num}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-[#0a1f0f] hover:bg-[#0f2a14] border border-[#1e4a24] hover:border-[#c9a84c]/40 rounded-xl px-4 py-3 transition-all group"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span className="text-[#a3b89a] group-hover:text-white transition-colors text-sm font-medium">
                      {storeInfo.whatsappDisplay[i]}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#c9a84c] hover:bg-[#b8953d] text-[#071510] font-bold rounded-2xl px-6 py-4 transition-all duration-200 hover:shadow-xl hover:shadow-[#c9a84c]/30 hover:-translate-y-0.5"
            >
              <Navigation size={18} />
              Open Directions in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
