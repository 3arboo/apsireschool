import { Hero } from '@/components/sections/home/Hero';
import { IntroSection } from '@/components/sections/home/IntroSection';
import { CategoriesSection } from '@/components/sections/home/CategoriesSection';
import { FeaturedCoursesSection } from '@/components/sections/home/FeaturedCoursesSection';
import { WhyChooseSection } from '@/components/sections/home/WhyChooseSection';
import { ExperienceSection } from '@/components/sections/home/ExperienceSection';
import { TeamSection } from '@/components/sections/home/TeamSection';
import { StatsSection } from '@/components/sections/home/StatsSection';
import { TestimonialsSection } from '@/components/sections/home/TestimonialsSection';
import { GalleryPreviewSection } from '@/components/sections/home/GalleryPreviewSection';
import { NewsSection } from '@/components/sections/home/NewsSection';
import { SocialSection } from '@/components/sections/home/SocialSection';
import { CtaSection } from '@/components/sections/home/CtaSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <CategoriesSection />
      <FeaturedCoursesSection />
      <WhyChooseSection />
      <ExperienceSection />
      <TeamSection />
      <StatsSection />
      <TestimonialsSection />
      <GalleryPreviewSection />
      <NewsSection />
      <SocialSection />
      <CtaSection />
    </>
  );
}
