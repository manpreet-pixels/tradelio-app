"use client";

import Hero from "@/components/Hero/hero";
import HorizontalScroll from "@/components/HorizontalScroll/HorizontalScroll";
import WhatSetsUsApart from "@/components/WhatSetsUsApart/WhatSetsUsApart";
import FeatureCards from "@/components/FeatureCards/FeatureCards";
import CTA from "@/components/CTA/CTA";
import Partners from "@/components/Partners/Partners";

export default function Home() {
  return (
    <>
    <Hero />
      <HorizontalScroll />
      {/* ---Moving Image section--- */}
        <section className="px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-6 mt-10 text-dark text-center md:text-[56px] lg:text-[64px] text-3xl font-bold" data-aos="fade-up">
              What is Tradelios ?
            </h2>
            <p className="mx-auto max-w-[670px] text-center md:text-2xl text-[18px] text-dark font-medium" data-aos="fade-up" data-aos-delay="100">
              Tradelios is the sister company of<span className="text-[#af531f]"> Smartemis</span> and supports both
              Smartemis practices and external practices in their daily
              operations. With tailored purchasing solutions for
              pharmaceuticals, consumables, and capital goods, as well as
              continuing education programs, we simplify the daily routines of
              medical practices. Through practical reporting tools and strategic
              consulting, we help optimize purchasing conditions and efficiently
              achieve business objectives
            </p>
          </div>
        </section>
      <WhatSetsUsApart />
      
      <FeatureCards
        items={[
          {
            title: "Optimized shopping opportunities",
            description:
              "Benefit from exclusive conditions for pharmaceuticals, consumables and capital goods that reduce your operating costs while ensuring the quality of your practice.",
          },
          {
            title: "Independence and control",
            description:
              "With Tradelios, you retain full control over your purchase while enjoying exclusive benefits.",
          },
          {
            title: "Efficient time use",
            description:
              "We take care of time-consuming price comparisons and negotiations, so you have more time to focus on growing and developing your practice.",
          },
          {
            title: "Individual support",
            description:
              "Our team offers additional consulting services from experienced practitioners upon request, which will support you in achieving your business goals.",
          },
        ]}
      />
      <Partners />
      <CTA />
    </>
  );
}
