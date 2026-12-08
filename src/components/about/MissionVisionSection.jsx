export default function MissionVisionSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#E8E3D5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <div className="rounded-2xl bg-[#FAFAF7] p-8 luxury-card-border">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A017]">
                Our Mission
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#111111] mt-2">
                Deliver Effortless, Unforgettable Arrivals
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#777777] leading-relaxed">
                To provide couples and families with immaculate luxury vehicles,
                dependable chauffeurs, and warm hospitality so they can savor every
                second of their celebration without worry.
              </p>
            </div>

            <div className="rounded-2xl bg-[#111111] p-8 text-white border border-[#D4A017]/35">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A017]">
                Our Vision
              </span>
              <h3 className="font-serif text-2xl font-semibold text-white mt-2">
                The Most Trusted Name in Wedding Mobility
              </h3>
              <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
                To set the benchmark for luxury wedding transportation through an
                ever-refined fleet, bespoke floral presentation, and timeless service
                excellence.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2 overflow-hidden rounded-3xl shadow-luxury luxury-card-border">
            <img
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85"
              alt="Bride and groom wedding celebration"
              loading="lazy"
              decoding="async"
              className="h-[380px] sm:h-[440px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
