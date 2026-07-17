import HeroCinematic from '../components/HeroCinematic';
import Products from '../components/Products';
import ProcessTimeline from '../components/ProcessTimeline';
import RiceComparison from '../components/RiceComparison';
import AIRiceRecommendation from '../components/AIRiceRecommendation';
import BulkCalculator from '../components/BulkCalculator';
import WholesalePortal from '../components/WholesalePortal';
import LiveOrderCounter from '../components/LiveOrderCounter';
import TrustSection from '../components/TrustSection';
import About from '../components/About';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Gallery from '../components/Gallery';
import { WaveDivider, CurveDivider, GradientOrbs, AnimatedRicePlant } from '../components/Decorations';

export default function HomePage() {
  return (
    <>
      <HeroCinematic />
      <Products />
      <WaveDivider color="#FAF7F2" />
      <ProcessTimeline />
      <CurveDivider color="#031B12" />
      <RiceComparison />
      <CurveDivider color="#FAF7F2" flip />
      <AIRiceRecommendation />
      <BulkCalculator />
      <WaveDivider color="#FAF7F2" />
      <WholesalePortal />
      <LiveOrderCounter />
      <WaveDivider color="#FAF7F2" />
      <TrustSection />
      <About />
      <Gallery />
      <div className="relative bg-white">
        <div className="absolute -left-4 top-20 opacity-10 hidden lg:block">
          <AnimatedRicePlant className="w-24 h-32" />
        </div>
        <div className="absolute -right-4 top-40 opacity-10 hidden lg:block">
          <AnimatedRicePlant className="w-20 h-28" />
        </div>
        <Features />
      </div>
      <Testimonials />
      <Contact />
    </>
  );
}
