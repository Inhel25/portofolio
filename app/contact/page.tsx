import ContactClient from "@/components/ContactClient";

export default function ContactPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto pt-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#5d96d6]">
          Contact
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1f3b5c]">
          Hubungi{" "}
          <span
            className="text-[#3579c2] font-normal"
            style={{ fontFamily: "var(--font-pacifico)" }}
          >
            Kristina Ina Helan
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#547596] leading-relaxed">
          Terbuka untuk informasi program magang, kolaborasi project web, atau
          diskusi ringan seputar frontend.
        </p>
      </section>

      <ContactClient />
    </div>
  );
}
