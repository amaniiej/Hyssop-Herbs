import { FaStar } from "react-icons/fa";

export default function Reviews() {
  const testimonials = [
    { name: "Customer", herb: "Hormonal Balance", text: "I went over six months without my period due to an irregular cycle. After using Addis's herbal products, my period finally returned. I'm so happy and grateful. Thank you, Addis!" },
    { name: "Customer", herb: "Liver Support", text: "I had gallstones and couldn't get comfortable in any way for a long time. After I tried your herbs I felt real relief in one month. Thank you, Addis!" },
    { name: "Customer", herb: "Women's Wellness", text: "My hot flashes kept coming and going, and they were painful. Within a week I felt relief, and within two weeks I had total relief. You worked magic for me, Addis!" },
    { name: "Customer", herb: "Gut Health", text: "For a long time, people asked when my baby was due — but I wasn't pregnant, just painfully bloated. Nothing helped until the herb I got from you. Now I finally feel like myself." },
    { name: "Customer", herb: "Hormonal Balance", text: "I went over six months without my period due to an irregular cycle. After using Addis's herbal products, my period finally returned. I'm so happy and grateful. Thank you, Addis!" },
    { name: "Customer", herb: "Liver Support", text: "I had gallstones and couldn't get comfortable in any way for a long time. After I tried your herbs I felt real relief in one month. Thank you, Addis!" },
    { name: "Customer", herb: "Women's Wellness", text: "My hot flashes kept coming and going, and they were painful. Within a week I felt relief, and within two weeks I had total relief. You worked magic for me, Addis!" },
    { name: "Customer", herb: "Gut Health", text: "For a long time, people asked when my baby was due — but I wasn't pregnant, just painfully bloated. Nothing helped until the herb I got from you. Now I finally feel like myself." }
  ];

  // Watermark grid positions
  const logoGrid = [
    { t: '5%', l: '10%' }, { t: '5%', l: '50%' }, { t: '5%', l: '90%' },
    { t: '25%', l: '30%' }, { t: '45%', l: '90%' },
    { t: '85%', l: '10%' }, { t: '85%', l: '50%' }, { t: '85%', l: '90%' },
    { t: '15%', l: '90%' }, { t: '75%', l: '5%' }
  ];

  // 2× duplication is enough for a seamless loop (was 2× before, keep it)
  const scrollItems = [...testimonials, ...testimonials];

  return (
    <section id="reviews" className="relative py-24 bg-[#EEE4D0] overflow-hidden">

      {/* Watermarks — lazy loaded, purely decorative */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.25]">
        {logoGrid.map((pos, i) => (
          <img
            key={i}
            src="/images/hysspo-bg-preview.webp"
            loading="lazy"
            decoding="async"
            width="150"
            height="150"
            className="absolute select-none"
            style={{
              top: pos.t,
              left: pos.l,
              width: '150px',
              transform: 'translate(60%, -40%) rotate(-15deg)'
            }}
            alt=""
          />
        ))}
      </div>

      {/* Green-yellow backdrop band */}
      <div
        className="absolute top-[15%] bottom-[15%] left-0 right-0 z-0 pointer-events-none overflow-hidden"
        style={{ background: "linear-gradient(135deg, #dbe8cb 0%, #f1f4d8 50%, #d4e4cd 100%)" }}
      >
        <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-[#EEE4D0] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#EEE4D0] to-transparent" />
      </div>

      <div className="relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 px-6">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-0.5 w-8 bg-amber-500" />
            <span className="text-[10px] tracking-[0.5em] uppercase text-amber-500 font-black">Sacred Testimonials</span>
            <div className="h-0.5 w-8 bg-amber-500" />
          </div>
          <h3 className="text-4xl md:text-5xl font-serif text-[#0b1f1a]">
            Witnessed <span className="italic text-green-400 font-light">Benefits</span>
          </h3>
        </div>

        {/* Marquee */}
        <div className="cards-container relative flex overflow-hidden">
          <div className="flex animate-marquee py-12 px-4 hover-parent" style={{ willChange: "transform" }}>
            {scrollItems.map((review, idx) => (
              <div key={idx} className="card relative shrink-0 mx-6">
                <div className="card-content flex flex-col justify-between p-8">
                  <div>
                    <div className="flex gap-1 mb-4 text-amber-400 text-[10px]">
                      <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>
                    <p className="tip italic font-serif text-[#0b1f1a] leading-relaxed">
                      "{review.text}"
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <div>
                      <p className="second-text text-[#0b1f1a]/70 uppercase tracking-widest text-[9px] font-black">{review.herb}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Edge fades */}
          <div className="absolute top-0 left-0 w-40 h-full bg-linear-to-r from-[#EEE4D0] to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-40 h-full bg-linear-to-l from-[#EEE4D0] to-transparent z-20 pointer-events-none" />
        </div>
      </div>

      <style>{`
        /* Card: removed backdrop-filter blur and pseudo-element blurs — big GPU win */
        .card {
          width: 380px;
          height: 240px;
          background-color: rgba(255, 255, 255, 0.55);
          border: 1px solid rgba(34, 197, 94, 0.15);
          border-radius: 24px;
          transition: transform 300ms ease, border-color 300ms ease, background-color 300ms ease;
          cursor: pointer;
        }

        .card:hover {
          transform: scale(1.05);
          border-color: rgba(34, 197, 94, 0.4);
          background-color: rgba(255, 255, 255, 0.75);
        }

        /* Sibling dim on hover — no blur, just opacity+scale (GPU-cheap) */
        .hover-parent:hover .card:not(:hover) {
          transform: scale(0.96);
          opacity: 0.55;
          transition: transform 300ms ease, opacity 300ms ease;
        }

        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }

        .card-content {
          height: 100%;
          width: 100%;
        }
      `}</style>
    </section>
  );
}
