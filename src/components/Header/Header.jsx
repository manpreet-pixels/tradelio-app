"use client";

import { useState, useEffect } from 'react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMobile = () => setMobileOpen((s) => !s);
  const toggleMobileService = () => setMobileServiceOpen((s) => !s);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="max-w-[1512px] mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Left: logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-3">
              <img
                src="/mainlogo.png"
                alt="Tradelios"
                className="h-8 md:h-10"
              />
            </a>
          </div>
          <div className="flex justify-end items-center w-full space-x-8">
            {/* Center: nav (desktop) */}
            <nav className="hidden lg:flex justify-center space-x-8 text-[#083827] font-medium">
              <a href="#" className="hover:text-[#af531f]">
                Welcome
              </a>
              <a href="#" className="hover:text-[#af531f]">
                concept
              </a>
              <a href="#" className="hover:text-[#af531f]">
                About Tradelios
              </a>

              {/* Service dropdown (hover) */}
              <div className="relative group">
                <button aria-haspopup="true" className="flex items-center gap-1 text-[#083827] hover:text-[#af531f] focus:outline-none">
                  <span>service</span>
                  <svg
                    className="w-3 h-3 text-[#083827]"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                <div role="menu" aria-label="Services" className="absolute left-1/2 top-full mt-1 -translate-x-1/2 w-56 bg-[#053827] rounded-md shadow-lg py-4 opacity-0 translate-y-2 scale-95 group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-100 invisible group-hover:visible pointer-events-none group-hover:pointer-events-auto transform transition-all duration-200 ease-out z-50 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto">
                  <a href="#" className="block px-6 py-3 text-white font-medium hover:text-[#af531f]">
                    Purchasing conditions
                  </a>
                  <a href="#" className="block px-6 py-3 text-white font-medium hover:text-[#af531f]">
                    Reporting
                  </a>
                  <a href="#" className="block px-6 py-3 text-white font-medium hover:text-[#af531f]">
                    Consulting
                  </a>
                  <a href="#" className="block px-6 py-3 text-white font-medium hover:text-[#af531f]">
                    Continuing education
                  </a>
                  <a href="#" className="block px-6 py-3 text-white font-medium hover:text-[#af531f]">
                    Smartemis
                  </a>
                  <a href="#" className="block px-6 py-3 text-white font-medium hover:text-[#af531f]">
                    All services
                  </a>
                </div>
              </div>

              <a href="#" className="hover:text-[#af531f]">
                career
              </a>
              <a href="#" className="hover:text-[#af531f]">
                contact
              </a>
            </nav>

            {/* Right: CTA button and mobile menu */}
            <div className="flex items-center justify-end gap-4">
              <a
                href="#calculate"
                className="hidden lg:inline-flex items-center mainbtn "
              >
                Calculate the advantages
              </a>

              {/* Mobile menu button */}
              <button onClick={toggleMobile} aria-expanded={mobileOpen} aria-label="Toggle menu" className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-[#083827]">
                {mobileOpen ? (
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile nav panel */}
      <div className={`lg:hidden bg-white border-t ${mobileOpen ? 'block' : 'hidden'}`}>
        <div className="px-4 pt-4 pb-6 space-y-2">
          <a href="#" className="block px-3 py-2 text-[#083827] font-medium rounded-md">Welcome</a>
          <a href="#" className="block px-3 py-2 text-[#083827] font-medium rounded-md">concept</a>
          <a href="#" className="block px-3 py-2 text-[#083827] font-medium rounded-md">About Tradelios</a>

          <div>
            <button onClick={toggleMobileService} className="w-full flex items-center justify-between px-3 py-2 text-[#083827] font-medium rounded-md">
              <span>service</span>
              <svg className={`w-4 h-4 transform transition-transform ${mobileServiceOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd"/></svg>
            </button>
            {mobileServiceOpen && (
              <div className="mt-1 ml-4 border-l border-gray-100 pl-3">
                <a href="#" className="block px-3 py-2 text-[#053827] font-medium">Purchasing conditions</a>
                <a href="#" className="block px-3 py-2 text-[#053827] font-medium">Reporting</a>
                <a href="#" className="block px-3 py-2 text-[#053827] font-medium">Consulting</a>
                <a href="#" className="block px-3 py-2 text-[#053827] font-medium">Continuing education</a>
                <a href="#" className="block px-3 py-2 text-[#053827] font-medium">Smartemis</a>
                <a href="#" className="block px-3 py-2 text-[#053827] font-medium">All services</a>
              </div>
            )}
          </div>

          <a href="#" className="block px-3 py-2 text-[#083827] font-medium rounded-md">career</a>
          <a href="#" className="block px-3 py-2 text-[#083827] font-medium rounded-md">contact</a>

          <a href="#calculate" className="block mt-2 px-3 py-2 bg-[#053827] text-white rounded-md text-center">Calculate the advantages</a>
        </div>
      </div>
      </header>

      {/* spacer to prevent content jump when header is fixed */}
      <div className="h-20" aria-hidden="true" />
    </>
  );
}
