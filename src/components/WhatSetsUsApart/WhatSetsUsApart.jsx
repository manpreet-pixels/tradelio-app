const DEFAULT_ICONS = [
  'https://cdn.prod.website-files.com/678162162364ada7dbf64379/679d1170f7f6933e64394d68_2.svg',
  'https://cdn.prod.website-files.com/678162162364ada7dbf64379/679d117069ebaf2b0a8dac7d_5.svg',
  'https://cdn.prod.website-files.com/678162162364ada7dbf64379/679d11729718e3b002c839df_8.svg',
];

function Circle({ src, alt = '' }) {
  return (
    <div className="circle flex justify-center items-center w-full pt-[100%] bg-white rounded-full relative">
      <img src={src} alt={alt} className="object-contain w-1/2 h-1/2 m-auto absolute inset-0" />
    </div>
  );
}

function AnimatedColumn({ icons, repeat = 2, animation }) {
  return (
    <div className="animated flex flex-col gap-6 items-stretch w-[40%] max-w-[140px] flex-none" style={{ animation }}>
      {Array.from({ length: repeat }).map((_, colIdx) => (
        <div className="single-column flex flex-col gap-[15px]" key={colIdx}>
          {icons.map((src, i) => (
            <Circle src={src} key={i} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function WhatSetsUsApart({ icons = DEFAULT_ICONS, repeat = 2 }) {
  return (
    <section className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="relative z-10" data-aos="fade-right">
            <h2 className="text-[24px] sm:text-[34px] lg:text-[46px] font-bold mb-6 leading-tight">What sets us apart</h2>
            <p className="text-base sm:text-lg mb-8 leading-relaxed max-w-xl">
              Tradelios is based on a clear vision: We want to help practices
              focus on what matters most – curative work – while simultaneously
              increasing their success sustainably through tailored solutions.
              Our services offer not only exclusive purchasing advantages, but
              also strategic support that strengthens your practice and makes it
              more efficient in the long term
            </p>
            <button className="mainbtn">Schedule a consultation</button>
          </div>

          {/* ---Columns Slides (refactored)--- */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden">
            <div className="flex justify-center items-start w-full px-12 gap-5">
              <AnimatedColumn icons={icons} repeat={repeat} animation={`scrollUp 30s linear infinite`} />
              <AnimatedColumn icons={icons} repeat={repeat} animation={`scrollDown 30s linear infinite`} />
            </div>
            <div className="overlayTop"></div>
            <div className="overlaybottom overlayTop"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollUp {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        @keyframes scrollDown {
          0% { transform: translateY(0%); }
          100% { transform: translateY(50%); }
        }
      `}</style>
    </section>
  );
}
