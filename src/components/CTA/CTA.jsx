import React from "react";

export default function CTA({
  imageSrc = "/cta.png",
  logoSrc = "/ctalogo.png",
  title = "Calculate your individual benefits",
  description =
    "Fill out our free form to easily calculate your personal benefits and receive tailored recommendations.",
  buttonText = "Calculate now",
  buttonHref = "#",
}) {
  return (
    <section className="md:py-16 py-8 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden" data-aos="fade-right">
            <img
              src={imageSrc}
              alt="clinic"
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div className="rounded-2xl p-8 md:p-12 shadow-lg bg-[#e1bc6e]" data-aos="fade-left">
            <div className="mb-6">
              <img src={logoSrc} alt="logo" className="h-8 md:h-10" />
            </div>

            <h3 className="text-2xl md:text-4xl font-bold text-[color:var(--primary-green)] mb-4">
              {title}
            </h3>

            <p className="text-base md:text-lg text-[color:var(--primary-green)] opacity-95 mb-8 leading-7">
              {description}
            </p>

            <a
              href={buttonHref}
              className="inline-block bg-[color:var(--primary-green)] text-white px-6 py-3 rounded-md shadow-md hover:opacity-90 transition"
            >
              {buttonText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
