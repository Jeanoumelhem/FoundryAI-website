import { Fit } from "@/components/sections/Fit";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteNav } from "@/components/sections/SiteNav";
import { System } from "@/components/sections/System";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <Hero />
        <Problem />
        <System />
        <Process />
        <Fit />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
