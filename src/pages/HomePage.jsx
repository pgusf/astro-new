import HeroSection from '../components/sections/HeroSection';
import FormworkVideosSection from '../components/sections/FormworkVideosSection';
import CalendarFlipbookSection from '../components/sections/CalendarFlipbookSection';
import CatalogFlipbookSection from '../components/sections/CatalogFlipbookSection';
import DivisionsGridSection from '../components/sections/DivisionsGridSection';
import SiteworkLineupSection from '../components/sections/SiteworkLineupSection';
import FeaturedProductsSection from '../components/sections/FeaturedProductsSection';
import LiveFloorAndCustomSection from '../components/sections/LiveFloorAndCustomSection';
import CaseStudiesSection from '../components/sections/CaseStudiesSection';
import EngineeringDeskSection from '../components/sections/EngineeringDeskSection';

const SHOW_OTHER_SECTIONS = false;

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FormworkVideosSection />
      <CalendarFlipbookSection />
      <CatalogFlipbookSection />
      {SHOW_OTHER_SECTIONS && (
        <>
          <DivisionsGridSection />
          <SiteworkLineupSection />
          <FeaturedProductsSection />
          <LiveFloorAndCustomSection />
          <CaseStudiesSection />
          <EngineeringDeskSection />
        </>
      )}
    </main>
  );
}
