import { UrgencyBar } from "@/components/UrgencyBar";
import { Hero } from "@/components/Hero";
import { WorkshopTimeline } from "@/components/WorkshopTimeline";
import { WhatYouLearn } from "@/components/WhatYouLearn";
import { WhoShouldAttend } from "@/components/WhoShouldAttend";
import { LearnFromExpert } from "@/components/LearnFromExpert";
import { FreeResources } from "@/components/FreeResources";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      <UrgencyBar />
      
      {/* 
        Add top padding to account for the sticky urgency bar.
        The exact padding might need adjustment based on the urgency bar's actual rendered height.
      */}
      <main className="pt-16 sm:pt-14">
        <Hero />
        <WorkshopTimeline />
        <WhatYouLearn />
        <WhoShouldAttend />
        <LearnFromExpert />
        <FreeResources />
      </main>
    </div>
  );
}
