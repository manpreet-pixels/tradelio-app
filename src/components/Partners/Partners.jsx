import React from "react";

const PARTNERS = [
  { src: "/zoetis.png", alt: "Zoetis" },
  { src: "/visiovet.png", alt: "Visiovet" },
  { src: "/zoetis.png", alt: "Virbac" },
  { src: "/viking.png", alt: "Viking" },
  { src: "/vetpraxis.png", alt: "Vetpraxis" },
  { src: "/visiovet.png", alt: "Vetera" },
  { src: "/veheri.png", alt: "Veheri" },
  { src: "/stkvet.png", alt: "Stkvet" },
  { src: "/serumwerk.png", alt: "Serumwerk" },
  { src: "/livisto.png", alt: "Livisto" },
  { src: "/kruuse.png", alt: "Kruuse" },
  { src: "/herosan.png", alt: "Herosan" },
  { src: "/heiland.png", alt: "Heiland" },
];

export default function Partners() {
  return (
    <section className="md:py-16 py-10">
      <div className="maincontainer">
        {/* Title */}
        <h2 className="mb-8 text-center text-3xl font-bold md:text-[46px]" data-aos="fade-up">
          Our industry partners
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4" data-aos="fade-up" data-aos-delay="100">
          {PARTNERS.map((partner, index) => (
            <div key={index} className="flex items-center justify-center p-4">
              <img
                src={partner.src}
                alt={partner.alt}
                className="h-auto md:max-w-[200px] max-w-full w-auto object-contain hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}