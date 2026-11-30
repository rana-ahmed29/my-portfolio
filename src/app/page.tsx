import Experience from "@/components/Experience";
import Approach from "@/components/Approach";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import RecentProjects from "@/components/RecentProject";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { navItems } from "@/data";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden bg-black-100 text-white">
      <FloatingNav navItems={navItems} />

      {/* Hero spans the full screen width */}
      <Hero />

      {/* Other sections go inside the padded, width-limited container */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-10">
        <Grid />
        <RecentProjects />
        <Experience />
        <Approach />
        <Footer />
      </div>
    </main>
  );
}
