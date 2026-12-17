import { MotionConfig } from "framer-motion";
import { BackToTop, ScrollProgress, SectionIndex } from "./components/Chrome";
import { Everyday } from "./components/sections/Everyday";
import { Hero } from "./components/sections/Hero";
import { Manifesto } from "./components/sections/Manifesto";
import { Marquee } from "./components/sections/Marquee";
import { Moments } from "./components/sections/Moments";
import { Reason } from "./components/sections/Reason";
import { Signature } from "./components/sections/Signature";
import { Vision } from "./components/sections/Vision";
import "./philosophie.css";

/** Page « Philosophie » — refonte moderne, mêmes couleurs, même discours.
 *  Le menu, le pied de page et le conseiller viennent du Shell du site. */
export function PhilosophyPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="philo bg-pforest-950 font-sans font-light text-pstone-700 antialiased">
        <ScrollProgress />
        <Hero />
        <Marquee />
        <Everyday />
        <Reason />
        <Moments />
        <Vision />
        <Manifesto />
        <Signature />
        <SectionIndex />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
