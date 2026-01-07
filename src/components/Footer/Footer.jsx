"use client";

import { footerLinks,  contactInfo } from "@/components/Footer/footerdata";
import FooterColumn from "./footercolumn";

export default function Footer() {
  return (
    <footer className="py-16 bg-[#fffbef] border-t border-[#d4cfc4]">
      <div className="maincontainer">

        <div className="flex lg:flex-row flex-col justify-between items-start md:gap-[80px] gap-[30px]">
          {/* Columns */}
          <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 lg:gap-8 md:mb-16 mb-3 flex-1">
            {footerLinks.map((col) => (
              <FooterColumn key={col.title} {...col} />
            ))}
          </div>

          {/* Contact */}
          <div className="max-w-[435px] flex-1 w-full mx-auto lg:mx-0">
            <div className="p-5 bg-white rounded-xl">
              <h3 className="text-lg font-bold mb-6" style={{ color: "var(--primary-green)" }}>
                Time for a chat?
              </h3>

              <ul className="space-y-4 mb-6">
                {contactInfo.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    
                    {/* ICONS INLINE (no extraction) */}
                    {item.type === "email" && (
                      <svg className="w-5 h-5 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        style={{ color: "var(--primary-green)" }}>
                        <rect x="3" y="4" width="18" height="16" rx="2" />
                        <path d="M3 7l9 6 9-6" />
                      </svg>
                    )}

                    {item.type === "phone" && (
                      <svg className="w-5 h-5 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        style={{ color: "var(--primary-green)" }}>
                        <path d="M22 16.92v3a2 2 0 01-2.18 2..." />
                      </svg>
                    )}

                    {item.type === "address" && (
                      <svg className="w-5 h-5 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        style={{ color: "var(--primary-green)" }}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    )}

                    {item.href ? (
                      <a href={item.href} className="text-base hover:underline" style={{ color: "var(--primary-green)" }}>
                        {item.label}
                      </a>
                    ) : (
                      <span className="text-base whitespace-pre-line" style={{ color: "var(--primary-green)" }}>
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <a href="/contact" className="mainbtn inline-flex items-center mt-8">
              Contact us
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 mt-[100px] border-t flex justify-between items-center border-[#d4cfc4]">
          <span className="text-lg font-bold" style={{ color: "var(--primary-green)" }}>
            TRADELIOS
          </span>
          <p className="text-sm">Designed by <strong>New Media Horizon</strong></p>
        </div>

      </div>
    </footer>
  );
}
