import React from "react";

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm px-8 py-10 flex flex-col items-center text-center mx-auto">
      <div className="w-20 h-20 rounded-full bg-[#083827] flex items-center justify-center mb-6">
        <div className="text-white w-10 h-10 flex">{icon}</div>
      </div>
      <h3 className="text-[24px] font-medium mb-4 leading-tight">{title}</h3>
      <p className="text-base leading-6">{description}</p>
    </div>
  );
}
