import { HeroSection } from '../components/HeroSection';
import { BrandMarquee } from '../components/BrandMarquee';
import { BlogTopicLinks } from '../components/BlogTopicLinks';
import { StatsBar } from '../components/StatsBar';
import { CoursesSection } from '../components/CoursesSection';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { FaqSection } from '../components/FaqSection';
import { ContactSection } from '../components/ContactSection';
import { getSiteContent } from '../lib/siteContent';

export default async function HomePage() {
  const { general, courses, brandLogos, testimonials } = await getSiteContent();

  return (
    <>
      <HeroSection
        lang="vi"
        initialGeneral={general}
      />
      <BrandMarquee
        lang="vi"
        initialLogos={brandLogos}
        initialDuration={general.marqueeDuration}
      />
      <StatsBar
        lang="vi"
        initialGeneral={general}
        initialCourses={courses}
      />
      <CoursesSection
        lang="vi"
        initialCourses={courses}
      />
      <BlogTopicLinks />
      <TestimonialCarousel
        lang="vi"
        testimonials={testimonials}
      />
      <FaqSection pagePath="/" />
      <ContactSection
        lang="vi"
        initialGeneral={general}
      />
    </>
  );
}
