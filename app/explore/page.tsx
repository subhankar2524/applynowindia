import type { Metadata } from "next";
import { Suspense } from "react";
import ExploreClient from "./explore-client";

export const metadata: Metadata = {
  title: "Explore Jobs — ApplyNow India",
  description:
    "Browse and filter verified Sarkari (government) job notices across India by category, qualification, state, and closing date.",
};

function ExploreFallback() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#fafafa] font-sans text-[#171717]">
      <div className="h-14 border-b border-[#171717]/[0.08] bg-white" />
      <div className="mx-auto flex w-full max-w-[1440px] gap-6 px-6 py-8">
        <div className="hidden h-96 w-[264px] shrink-0 rounded-xl border border-[#171717]/[0.08] bg-white lg:block" />
        <div className="h-96 flex-1 rounded-xl border border-[#171717]/[0.08] bg-white" />
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<ExploreFallback />}>
      <ExploreClient />
    </Suspense>
  );
}
