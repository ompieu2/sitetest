"use client";

import { useEffect, useState } from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa6";
import { ShieldAlert, Cpu, CalendarClock, Headphones, Zap } from "lucide-react";

export function Features() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full bg-[#0D111A] font-inter font-bold text-white py-12 overflow-hidden">
      {/* Grid Background Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1F2633_1px,transparent_1px),linear-gradient(to_bottom,#1F2633_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-40 z-0" />
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2 z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className={`text-center space-y-4 mb-16 transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
          <h2 className="bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF] to-[#D4D4D8] bg-clip-text text-3xl sm:text-5xl font-black text-transparent tracking-tight">
            Unmatched Infrastructure Powers Your Server
          </h2>
          <p className="text-[#8F9CAE] font-medium text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Discover high performance & low latency infrastructure crafted for the public's enjoyment. With Octiel, you will have little to no lag. Our support team is always available around the clock for any enquiries you may have!
            </p>
        </div>

        {/* Top Grid Row (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          {/* Card 1: DDoS Mitigation */}
          <div className="bg-[#111622]/60 border-2 border-blue-600/80 rounded-2xl p-8 backdrop-blur-sm flex flex-col justify-between min-h-[340px] shadow-[0_0_30px_rgba(37,99,255,0.15)]">
            <div className="space-y-4">
              <div className="p-2 w-fit bg-blue-500/10 rounded-xl border border-blue-500/20 text-[#2563FF]">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black tracking-tight">Enterprise Attack Defense</h3>
                <p className="text-[#8F9CAE] font-medium text-sm leading-relaxed">
                  Keep malicious traffic away from your players. Our global scrubbing layers absorb massive digital assaults instantly without disrupting your connectivity.
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <div className="text-4xl font-black text-[#2563FF] tracking-tight">6 Tbps+</div>
              <div className="flex justify-between items-center pt-2 border-t border-white/5 text-xs font-semibold text-[#8F9CAE]">
                <span className="flex items-center gap-1 text-blue-400">
                  <FaArrowUp className="w-3 h-3" /> Blocked
                </span>
                <span className="text-white font-bold">1000+ <span className="text-[#8F9CAE] font-medium">Incidents</span></span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold text-[#8F9CAE]">
                <span className="flex items-center gap-1 text-blue-400">
                  <FaArrowDown className="w-3 h-3" /> Top Threshold
                </span>
                <span className="text-white font-bold">6Tbps+</span>
              </div>
            </div>
          </div>

          {/* Card 2: Enterprise Hardware */}
          <div className="bg-[#111622]/40 border border-white/5 hover:border-white/10 transition rounded-2xl p-8 backdrop-blur-sm flex flex-col justify-between min-h-[340px]">
            <div className="space-y-4">
              <div className="p-2 w-fit bg-white/5 rounded-xl border border-white/10 text-white/80">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black tracking-tight">Next-Gen Components</h3>
                <p className="text-[#8F9CAE] font-medium text-sm leading-relaxed">
                  Run resource-intensive mods smoothly utilizing cutting-edge processors, swift solid-state storage arrays, and high-frequency memory modules.
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="text-4xl font-black text-[#2563FF] tracking-tight">99.9%</div>
              <div className="text-xs font-semibold text-[#8F9CAE] mb-2">Verified availability</div>
              <div className="grid grid-cols-10 gap-1">
                {[...Array(30)].map((_, i) => (
                  <span key={i} className="h-1.5 rounded-full bg-[#2563FF]" />
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Uptime & Maintenance */}
          <div className="bg-[#111622]/40 border border-white/5 hover:border-white/10 transition rounded-2xl p-8 backdrop-blur-sm flex flex-col justify-between min-h-[340px]">
            <div className="space-y-4">
              <div className="p-2 w-fit bg-white/5 rounded-xl border border-white/10 text-white/80">
                <CalendarClock className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black tracking-tight">Reliable Maintenance</h3>
                <p className="text-[#8F9CAE] font-medium text-sm leading-relaxed">
                  Our team has been working on getting our uptime as good as we can, and our maintenance periods are always communicated in a favourable time manner!
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="text-4xl font-black text-[#2563FF] tracking-tight">99.9%</div>
              <div className="text-xs font-semibold text-[#8F9CAE] mb-2">Uptime & Maintenance</div>
              <div className="grid grid-cols-10 gap-1">
                {[...Array(30)].map((_, i) => (
                  <span key={i} className="h-1.5 rounded-full bg-[#2563FF]" />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Grid Row (2 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 4: Customer Support */}
          <div className="bg-[#111622]/40 border border-white/5 hover:border-white/10 transition rounded-2xl p-8 backdrop-blur-sm min-h-[180px] flex flex-col justify-center gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 rounded-xl border border-white/10 text-white/80">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black tracking-tight">Accelerated Assistance</h3>
            </div>
            <p className="text-[#8F9CAE] font-medium text-sm leading-relaxed">
              Skip complex automated routing menus. Interact immediately with knowledgeable human experts who resolve technical issues within single-digit minute windows.
            </p>
          </div>

          {/* Card 5: Fast Network */}
          <div className="bg-[#111622]/40 border border-white/5 hover:border-white/10 transition rounded-2xl p-8 backdrop-blur-sm min-h-[180px] flex flex-col justify-center gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 rounded-xl border border-white/10 text-white/80">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black tracking-tight">Ultra-Low Latency Routing</h3>
            </div>
            <p className="text-[#8F9CAE] font-medium text-sm leading-relaxed">
              Deliver fluid gameplay experiences globally. Premium bandwidth allocations and Tier-IV datacenter endpoints keep ping minimal during heavy server loads.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}