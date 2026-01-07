import React from "react";
import FeatureCard from "./FeatureCard";

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6 m-auto">
      <path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function FeatureCards({ items = [] }) {
  return (
    <section className=" py-3">
      <div className="maincontainer">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up">
          {items.map((it, idx) => (
            <FeatureCard
              key={idx}
              icon={<CheckIcon />}
              title={it.title}
              description={it.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
