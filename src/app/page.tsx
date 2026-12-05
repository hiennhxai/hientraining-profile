import dynamic from 'next/dynamic';
import { HeroSection } from '../components/HeroSection';
import { BrandMarquee } from '../components/BrandMarquee';
import { BlogTopicLinks } from '../components/BlogTopicLinks';
import { StatsBar } from '../components/StatsBar';
import { FaqSection } from '../components/FaqSection';
import { getSiteContent } from '../lib/siteContent';

const CoursesSection = dynamic(() => import('../components/CoursesSection').then(m => m.CoursesSection));
const TestimonialCarousel = dynamic(() => import('../components/TestimonialCarousel').then(m => m.TestimonialCarousel));
const ContactSection = dynamic(() => import('../components/ContactSection').then(m => m.ContactSection));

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
