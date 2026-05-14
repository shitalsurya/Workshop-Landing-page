import { UrgencyBar } from "@/components/UrgencyBar";
import { Hero } from "@/components/Hero";
import { WorkshopTimeline } from "@/components/WorkshopTimeline";
import { WhatYouLearn } from "@/components/WhatYouLearn";
import { WhoShouldAttend } from "@/components/WhoShouldAttend";
import { LearnFromExpert } from "@/components/LearnFromExpert";
import { FAQ } from "@/components/FAQ";
import { FreeResources } from "@/components/FreeResources";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      <UrgencyBar />
      <main className="pt-14">
        <Hero />
        <WorkshopTimeline />
        <WhatYouLearn />
        <WhoShouldAttend />
        <LearnFromExpert />
        <FAQ />
        <FreeResources />
      </main>
      <Footer />
    </div>
  );
}
