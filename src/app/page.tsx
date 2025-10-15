import HeroSlider from '@/components/home/HeroSlider';
import FeaturedServices from '@/components/home/FeaturedServices';
import AboutSection from '@/components/home/AboutSection';
import GalleryCarousel from '@/components/home/GalleryCarousel';
import InspirationalQuote from '@/components/home/InspirationalQuote';
import Sidebar from '@/components/home/Sidebar';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSlider />
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-12 xl:gap-x-16">
          <div className="lg:col-span-2 space-y-12 md:space-y-20">
            <FeaturedServices />
            <AboutSection />
            <GalleryCarousel />
            <InspirationalQuote />
          </div>
          <aside className="lg:col-span-1 mt-12 lg:mt-0">
            <div className="sticky top-24 space-y-10">
              <Sidebar />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
