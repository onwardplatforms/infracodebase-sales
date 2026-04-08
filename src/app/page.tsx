import { DeckExperience } from "@/components/DeckExperience";
import { Hero } from "@/components/sections/Hero";
import { EnterpriseReality } from "@/components/sections/EnterpriseReality";
import { CodeGenProblem } from "@/components/sections/CodeGenProblem";
import { TheAnswer } from "@/components/sections/TheAnswer";
import { UniversalContext } from "@/components/sections/UniversalContext";
import { UbiquitousTooling } from "@/components/sections/UbiquitousTooling";
import { ProductionAgent } from "@/components/sections/ProductionAgent";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { EnterpriseGrade } from "@/components/sections/EnterpriseGrade";
import { CallToAction } from "@/components/sections/CallToAction";

const sectionNames = [
  "Infracodebase",
  "The Reality",
  "The Challenge",
  "The Answer",
  "Universal Context",
  "Ubiquitous Tooling",
  "Production-Grade Agent",
  "What You Get",
  "Enterprise Grade",
  "Let's Talk",
];

export default function Home() {
  return (
    <DeckExperience sectionNames={sectionNames}>
      <Hero />
      <EnterpriseReality />
      <CodeGenProblem />
      <TheAnswer />
      <UniversalContext />
      <UbiquitousTooling />
      <ProductionAgent />
      <HowItWorks />
      <EnterpriseGrade />
      <CallToAction />
    </DeckExperience>
  );
}
