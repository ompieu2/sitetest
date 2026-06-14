"use client";

import { useState } from "react";
import { Cpu, HardDrive, Layers, CircleDollarSign, ShieldCheck } from "lucide-react";

// Server configuration array for easy management
const DEDICATED_SERVERS = [
  {
    id: "ryzen-5950x",
    cpu: "Ryzen 9 5950X",
    ram: "128GB DDR4",
    storage: "1TB NVMe",
    bandwidth: "30TB",
    price: 129,
    outOfStock: true,
    tag: "Value King",
  },
  {
    id: "ryzen-7600",
    cpu: "Ryzen 5 7600",
    ram: "96-192GB DDR5",
    storage: "2TB NVMe",
    bandwidth: "30TB",
    price: 129,
    outOfStock: false,
    tag: "Next-Gen Entry",
  },
  {
    id: "ryzen-7950x",
    cpu: "Ryzen 9 7950X",
    ram: "96-192GB DDR5",
    storage: "2TB NVMe",
    bandwidth: "50TB",
    price: 159,
    outOfStock: false,
    tag: "Popular",
  },
  {
    id: "ryzen-9950x",
    cpu: "Ryzen 9 9950X",
    ram: "128-256GB DDR5",
    storage: "2TB NVMe",
    bandwidth: "50TB",
    price: 199,
    outOfStock: false,
    tag: "Ultimate Power",
  },
];

export default function DedicatedPage() {
  const [servers] = useState(DEDICATED_SERVERS);

  return (
    <div className="relative min-h-screen w-full bg-[#0D111A] font-inter font-bold text-white pt-32 pb-24 overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1F2633_1px,transparent_1px),linear-gradient(to_bottom,#1F2633_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-40 z-0" />
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Page Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF] to-[#D4D4D8] bg-clip-text text-4xl sm:text-6xl font-black text-transparent tracking-tight">
            Bare Metal Dedicated Power
          </h1>
          <p className="text-[#8F9CAE] font-medium text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Unpack unmatched hosting performance with exclusive, isolated bare-metal servers configured perfectly for massive player counts and community networks.
          </p>
        </div>

        {/* Desktop Table View / Mobile Layout Grid */}
        <div className="w-full bg-[#111622]/40 border border-white/5 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Header Row (Hidden on mobile) */}
          <div className="hidden md:grid grid-cols-5 bg-[#141B2B] px-8 py-5 border-b border-white/5 text-xs tracking-wider text-[#8F9CAE] uppercase font-black">
            <div className="flex items-center gap-2"><Cpu className="w-4 h-4 text-blue-500" /> CPU Architecture</div>
            <div className="flex items-center gap-2"><Layers className="w-4 h-4 text-blue-500" /> Memory</div>
            <div className="flex items-center gap-2"><HardDrive className="w-4 h-4 text-blue-500" /> Disk Array</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-blue-500" /> Traffic Capacity</div>
            <div className="flex items-center gap-2 justify-end"><CircleDollarSign className="w-4 h-4 text-blue-500" /> Rate Structure</div>
          </div>

          {/* Server Config Rows */}
          <div className="divide-y divide-white/5">
            {servers.map((server) => (
              <div 
                key={server.id} 
                className={`grid grid-cols-1 md:grid-cols-5 px-6 md:px-8 py-6 md:py-7 items-center transition-all duration-200 ${
                  server.outOfStock ? "opacity-60 bg-black/10" : "hover:bg-white/[0.02]"
                }`}
              >
                {/* CPU Column */}
                <div className="space-y-1.5 mb-4 md:mb-0">
                  <div className="flex items-center gap-3">
                    <span className="text-lg md:text-xl font-black tracking-tight text-white">
                      {server.cpu}
                    </span>
                    {server.outOfStock ? (
                      <span className="px-2 py-0.5 text-[10px] uppercase font-black tracking-wide bg-red-500/10 border border-red-500/20 text-red-400 rounded-md">
                        Sold Out
                      </span>
                    ) : server.tag ? (
                      <span className="px-2 py-0.5 text-[10px] uppercase font-black tracking-wide bg-blue-500/10 border border-blue-500/20 text-[#2563FF] rounded-md">
                        {server.tag}
                      </span>
                    ) : null}
                  </div>
                  <div className="md:hidden text-xs text-[#8F9CAE] font-medium">Dedicated CPU Core Allocation</div>
                </div>

                {/* Memory Column */}
                <div className="mb-3 md:mb-0">
                  <span className="text-sm md:text-base text-white/90 font-bold block">
                    <span className="md:hidden text-xs text-[#8F9CAE] font-medium block mb-0.5">RAM Capacity</span>
                    {server.ram}
                  </span>
                </div>

                {/* Storage Column */}
                <div className="mb-3 md:mb-0">
                  <span className="text-sm md:text-base text-white/90 font-bold block">
                    <span className="md:hidden text-xs text-[#8F9CAE] font-medium block mb-0.5">Storage Allocation</span>
                    {server.storage}
                  </span>
                </div>

                {/* Bandwidth Column */}
                <div className="mb-5 md:mb-0">
                  <span className="text-sm md:text-base text-white/90 font-bold block">
                    <span className="md:hidden text-xs text-[#8F9CAE] font-medium block mb-0.5">Premium Backhaul</span>
                    {server.bandwidth}
                  </span>
                </div>

                {/* Price / Action Column */}
                <div className="flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t border-white/5 md:border-none">
                  <div className="text-left md:text-right">
                    <div className="text-xs text-[#8F9CAE] font-medium">Monthly Flat Rate</div>
                    <div className="text-xl md:text-2xl font-black text-white tracking-tight">
                      ${server.price}<span className="text-xs text-[#8F9CAE] font-medium">/mo</span>
                    </div>
                  </div>

                  <button
                    disabled={server.outOfStock}
                    className={`h-11 px-6 rounded-xl font-bold text-sm transition-all shadow-md ${
                      server.outOfStock 
                        ? "bg-white/5 border border-white/5 text-white/30 cursor-not-allowed"
                        : "bg-[#2563FF] hover:bg-blue-700 text-white shadow-blue-900/20"
                    }`}
                  >
                    {server.outOfStock ? "Unavailable" : "Configure"}
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Feature/Trust Badges Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 text-center sm:text-left">
          <div className="bg-[#111622]/20 border border-white/5 rounded-xl p-5">
            <h4 className="text-sm font-black text-white mb-1">Instant Deployment</h4>
            <p className="text-xs text-[#8F9CAE] font-medium">Pre-bladed hardware slots deploy configurations rapidly inside automated environments.</p>
          </div>
          <div className="bg-[#111622]/20 border border-white/5 rounded-xl p-5">
            <h4 className="text-sm font-black text-white mb-1">Full Root Dashboard</h4>
            <p className="text-xs text-[#8F9CAE] font-medium">Complete access rights parameters allowing system environment tailoring seamlessly.</p>
          </div>
          <div className="bg-[#111622]/20 border border-white/5 rounded-xl p-5">
            <h4 className="text-sm font-black text-white mb-1">No Setup Premiums</h4>
            <p className="text-xs text-[#8F9CAE] font-medium">All provisioning workflows carry complete setup coverage without unexpected baseline fees.</p>
          </div>
        </div>

      </div>
    </div>
  );
}