"use client";

import { useEffect, useState, useRef } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0D111A] font-inter font-bold text-white pt-20">
      {/* Background grid texture layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1F2633_1px,transparent_1px),linear-gradient(to_bottom,#1F2633_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
      
      {/* Background blobs / dynamic color fills */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob pointer-events-none z-0" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 pointer-events-none z-0" />
      <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 relative z-10 w-full">
        <div className="flex flex-col items-center justify-center text-center">
          <div className={`space-y-6 w-full transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
            <div className="flex flex-col items-center justify-center text-center w-full">
              <h1 className="px-4 sm:px-12 w-full bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF] to-[#D4D4D8] bg-clip-text text-4xl sm:text-6xl md:text-7xl text-transparent font-black leading-tight tracking-tight">
                Game server hosting built
                <span className="block">for excellence & reliability.</span>
              </h1>
            </div>

            <div className="mt-4 w-full sm:w-3/4 lg:w-1/2 mx-auto">
              <span className="text-[#D9D9D9] text-base sm:text-lg md:text-xl max-w-2xl text-center block">
                Play in literally seconds. Don't worry about outdated hardware, featureless game panels, or non-existant support. Our custom game panel, Ryzen 9950X CPUs, and crazy-fast support is ready to support your community. Give us a try!
              </span>
            </div>
            
            {/* Call to action buttons with your stylized svg graphics */}
            <div className="flex justify-center items-center flex-wrap gap-4 pt-4">
              <a 
                href="/games" 
                className="inline-flex items-center justify-center gap-2 align-middle text-center select-none border whitespace-no-wrap bg-blue-600 text-white hover:bg-blue-700 transition-all font-bold" 
                style={{ padding: "12px 24px", boxShadow: "0px 7px 9px rgba(2, 28, 94, 0.2)", borderStyle: "none", borderRadius: "12px", fontSize: "16px" }}
              >
                Launch Your Community
                <svg className="w-4 h-4 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a 
                href="https://discord.gg/3b9eHWbX" 
                className="inline-flex items-center justify-center gap-2 align-middle text-center select-none border whitespace-no-wrap text-gray-100 border-gray-100 hover:bg-gray-100 hover:text-black bg-transparent transition-all font-bold" 
                style={{ padding: "12px 24px", borderRadius: "12px", borderWidth: "1px", borderColor: "rgba(248,249,250,0.2)", fontSize: "16px" }}
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 127.14 96.36">
                  <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a74.37,74.37,0,0,0,6.73-11A68.21,68.21,0,0,1,28.4,80.52c.95-.7,1.87-1.44,2.75-2.2a75.52,75.52,0,0,0,71.84,0c.88.77,1.8,1.51,2.75,2.2a68.21,68.21,0,0,1-10.35,4.83,74.37,74.37,0,0,0,6.73,11,105.73,105.73,0,0,0,31-18.83C129.5,49.61,123.41,26.73,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.93,46,53.84,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.17,46,96.08,53,91,65.69,84.69,65.69Z"/>
                </svg>
                Join Our Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}