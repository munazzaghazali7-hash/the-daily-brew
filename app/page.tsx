import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { SignatureMenu } from "@/components/sections/SignatureMenu";
import { StorySection } from "@/components/sections/StorySection";
import { VisitSection } from "@/components/sections/VisitSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StorySection />
      <SignatureMenu />
      <Gallery />
      <VisitSection />
    </>
  );
}
