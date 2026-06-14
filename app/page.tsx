import { Navbar } from "@/components/layout/nav";
import { Hero } from "@/components/layout/hero";
import { Features } from "@/components/layout/features";

export default function Page() {
  return (
    <div className="relative min-h-screen w-full bg-[#0D111A]">
      <Navbar />
      <Hero />
      <Features />
    </div>
  );
}