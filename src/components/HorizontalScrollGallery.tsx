"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";

export default function HorizontalScrollGallery() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const timer = setInterval(() => {
      const firstCard = track.children[1] as HTMLElement; // First child is the style tag, so index 1 is the first card
      if (!firstCard) return;
      
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      const currentScroll = track.scrollLeft;
      
      // If we are at the end, smoothly scroll back to the start
      if (currentScroll >= maxScrollLeft - 10) {
        track.scrollTo({
          left: 0,
          behavior: "smooth"
        });
      } else {
        // Scroll forward by one card width (plus some gap buffer so snap takes over)
        track.scrollTo({
          left: currentScroll + firstCard.offsetWidth,
          behavior: "smooth"
        });
      }
    }, 4000); // 4 seconds per slide

    return () => clearInterval(timer);
  }, []);

  return (
    <div 
      id="about"
      className="relative w-full h-screen overflow-hidden bg-[#FFFFFF] border-b border-[#B0B7C3] flex items-center justify-center"
    >
      {/* Horizontal Track Container */}
      <div 
        ref={trackRef} 
        className="flex flex-row items-center h-full w-full overflow-x-auto snap-x snap-mandatory px-[10vw] gap-8 sm:gap-12 no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}} />
        
        {/* CARD 1: Intro Text & Hero Image (80vw / 80vh) */}
        <div className="w-[80vw] h-[80vh] flex-shrink-0 snap-center bg-[#F5F2EB] rounded-3xl overflow-hidden border border-[#B0B7C3] shadow-md grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 space-y-6 text-[#0D3C6A]">
            <span className="text-[10px] font-bold tracking-[0.3em] text-[#00A896] uppercase block">
              GUNALIFE Collections
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#0D3C6A] leading-tight font-light">
              Alternative rituals <br />
              for <span className="italic font-light">skin health.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#00A896] leading-relaxed tracking-wide font-light max-w-md">
              Discover our carefully curated products and step-by-step rituals. Browse our collection showing alternating videos and product images.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#0D3C6A]">
              <span>Swipe to explore</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
          <div className="relative h-full w-full bg-[#B0B7C3] pointer-events-none">
            <Image data-pin-nopin="true" 
              src="/hero-products.png" 
              alt="GUNALIFE skincare collection" 
              fill 
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* CARD 2: Video Panel (Deep Cleansing Loop, 80vw / 80vh) */}
        <div className="w-[80vw] h-[80vh] flex-shrink-0 snap-center relative overflow-hidden bg-black rounded-3xl border border-[#B0B7C3] shadow-md">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="object-cover w-full h-full opacity-80 pointer-events-none"
          >
            <source src="/ritual-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
          <div className="absolute bottom-12 left-12 z-10 text-white space-y-2 pointer-events-none">
            <span className="text-[8px] font-bold uppercase tracking-widest text-white/80 block">[ Step 01 ]</span>
            <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider">Milk Cleansing Ritual</h3>
          </div>
        </div>

        {/* CARD 3: Image Panel (Active Hydration Splash, 80vw / 80vh) */}
        <div className="w-[80vw] h-[80vh] flex-shrink-0 snap-center bg-white rounded-3xl border border-[#B0B7C3] shadow-md grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="relative h-full w-full bg-[#B0B7C3] flex items-center justify-center p-8 pointer-events-none">
            <div className="relative w-full max-w-[280px] aspect-square drop-shadow-2xl">
              <Image data-pin-nopin="true" 
                src="/cream-splash.png" 
                alt="Active hydration splash cream" 
                fill 
                sizes="(max-w-768px) 250px, 350px"
                className="object-contain"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 space-y-6 text-[#0D3C6A]">
            <span className="text-[9px] font-bold tracking-[0.25em] text-[#00A896] uppercase block">
              Step 02
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider">
              Active Hydration
            </h3>
            <p className="text-xs sm:text-sm text-[#00A896] leading-relaxed font-light max-w-md">
              Locks moisture deep into your cells with organic coconut oil extracts, nourishing squalane, and barrier protection lipid complexes.
            </p>
          </div>
        </div>

        {/* CARD 4: Video Panel (Model Skin Promise Loop, 80vw / 80vh) */}
        <div className="w-[80vw] h-[80vh] flex-shrink-0 snap-center relative overflow-hidden bg-black rounded-3xl border border-[#B0B7C3] shadow-md">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="object-cover w-full h-full opacity-80 pointer-events-none"
          >
            <source src="/promise-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
          <div className="absolute bottom-12 left-12 z-10 text-white space-y-2 pointer-events-none">
            <span className="text-[8px] font-bold uppercase tracking-widest text-white/80 block">[ Step 03 ]</span>
            <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider">Deep Botanical Recovery</h3>
          </div>
        </div>

        {/* CARD 5: Image Panel (Daily Moisturizer Jar, 80vw / 80vh) */}
        <div className="w-[80vw] h-[80vh] flex-shrink-0 snap-center bg-[#F5F2EB] rounded-3xl border border-[#B0B7C3] shadow-md grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 space-y-6 text-[#0D3C6A]">
            <span className="text-[9px] font-bold tracking-[0.25em] text-[#00A896] uppercase block">
              Step 04
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider">
              Daily Moisturizer
            </h3>
            <p className="text-xs sm:text-sm text-[#00A896] leading-relaxed font-light max-w-md">
              A rich daily barrier cream that shields the skin from environmental stressors. Instantly calms redness and smooths textured layers.
            </p>
          </div>
          <div className="relative h-full w-full bg-white flex items-center justify-center p-8 pointer-events-none">
            <div className="relative w-full max-w-[260px] aspect-square drop-shadow-xl">
              <Image data-pin-nopin="true" 
                src="/daily-moisturizer.png" 
                alt="GUNALIFE daily moisturizer jar" 
                fill 
                sizes="(max-w-768px) 250px, 350px"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* CARD 6: Video Panel (Skincare Bottle Loop, 80vw / 80vh) */}
        <div className="w-[80vw] h-[80vh] flex-shrink-0 snap-center relative overflow-hidden bg-black rounded-3xl border border-[#B0B7C3] shadow-md">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="object-cover w-full h-full opacity-80 pointer-events-none"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D3C6A]/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4 z-10 text-white space-y-6 pointer-events-none">
            <span className="text-[10px] font-bold tracking-[0.3em] text-white/80 uppercase block">
              The Guna Life Pledge
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl italic font-light tracking-wide leading-tight">
              "Pure Ingredients. <br /> Visible Results."
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light max-w-md mx-auto">
              Our products are crafted with clinically proven botanicals and packaged responsibly in recyclable materials.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
