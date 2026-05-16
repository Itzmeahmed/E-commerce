import { Star, Quote } from "lucide-react";
import { reviews } from "../data/storeData";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-[#c9a84c] text-[#c9a84c]" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-[#071510] py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Customer Reviews
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            What Our{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d080 100%)" }}
            >
              Customers Say
            </span>
          </h2>
          <p className="text-[#7a9e80] text-lg max-w-xl mx-auto">
            Trusted by shoppers across Mysuru. Real customers. Real opinions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-[#0a1f0f] border border-[#1e4a24] hover:border-[#c9a84c]/40 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#c9a84c]/5"
            >
              <div className="flex items-center justify-between">
                <StarRating count={review.rating} />
                <Quote size={18} className="text-[#c9a84c]/30" />
              </div>
              <p className="text-[#a3b89a] text-sm leading-relaxed flex-1">"{review.text}"</p>
              <div className="flex items-center justify-between pt-4 border-t border-[#1e4a24]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] font-bold text-sm">
                    {review.name[0]}
                  </div>
                  <span className="text-white text-sm font-medium">{review.name}</span>
                </div>
                <span className="text-[#5a8a60] text-xs">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0a1f0f] border border-[#1e4a24] rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6 justify-center text-center sm:text-left">
          <div className="flex -space-x-2">
            {["R", "P", "I", "F"].map((letter) => (
              <div
                key={letter}
                className="w-10 h-10 rounded-full bg-[#c9a84c]/20 border-2 border-[#071510] flex items-center justify-center text-[#c9a84c] font-bold text-sm"
              >
                {letter}
              </div>
            ))}
          </div>
          <div>
            <div className="flex justify-center sm:justify-start gap-0.5 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-[#c9a84c] text-[#c9a84c]" />
              ))}
            </div>
            <p className="text-white font-semibold">Rated 5.0 / 5.0 by our customers</p>
            <p className="text-[#7a9e80] text-sm">Trusted by hundreds of shoppers in Meena Bazaar, Mysuru</p>
          </div>
        </div>
      </div>
    </section>
  );
}
