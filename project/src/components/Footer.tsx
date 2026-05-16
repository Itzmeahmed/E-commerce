import { MapPin, Clock } from "lucide-react";
import { storeInfo } from "../data/storeData";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Brands", href: "#brands" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#030d06] border-t border-[#1e4a24] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Logo Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg"
                alt="Ahmed Bazaar"
                className="h-12 w-12 rounded-full border border-[#c9a84c]/40 object-cover"
              />

              <div>
                <p className="text-[#c9a84c] font-bold text-lg">
                  Ahmed Bazaar
                </p>

                <p className="text-[#5a8a60] text-xs">
                  Authorized Innerwear Retailer
                </p>
              </div>
            </a>

            <p className="text-[#5a8a60] text-sm leading-relaxed">
              Premium innerwear and nightwear at the heart of Meena Bazaar,
              Mysuru. Genuine brands, honest prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">
              Quick Links
            </p>

            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#5a8a60] hover:text-[#c9a84c] text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">
              Our Brands
            </p>

            <ul className="flex flex-col gap-2.5">
              {[
                "Dixcy Scott",
                "Rupa",
                "Poomex",
                "Techdri",
                "Meety",
                "Dixcy Scott Women",
              ].map((brand) => (
                <li
                  key={brand}
                  className="text-[#5a8a60] text-sm"
                >
                  {brand}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">
              Contact
            </p>

            <div className="flex flex-col gap-3">

              {/* Address */}
              <div className="flex items-start gap-2 text-[#5a8a60] text-sm">
                <MapPin
                  size={14}
                  className="text-[#c9a84c] shrink-0 mt-0.5"
                />

                <span>{storeInfo?.address}</span>
              </div>

              {/* Timing */}
              <div className="flex items-center gap-2 text-[#5a8a60] text-sm">
                <Clock
                  size={14}
                  className="text-[#c9a84c] shrink-0"
                />

                <span>{storeInfo?.hours}</span>
              </div>

              {/* WhatsApp */}
              {storeInfo?.whatsapp?.map((num, i) => (
                <a
                  key={num}
                  href={`https://wa.me/${num}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#5a8a60] hover:text-[#c9a84c] text-sm transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#25D366"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>

                  <span>
                    {storeInfo?.whatsappDisplay?.[i]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 border-t border-[#0f2a14] flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-[#3a6a40] text-xs">
            © {new Date().getFullYear()} Ahmed Bazaar. All rights reserved.
            Meena Bazaar, Mysuru, Karnataka.
          </p>

          <p className="text-[#3a6a40] text-xs">
            Authorized Retailer — Genuine Products Only
          </p>
        </div>
      </div>
    </footer>
  );
}