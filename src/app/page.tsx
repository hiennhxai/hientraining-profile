"use client";

import { useState } from "react";
import { HeroSection } from "../components/HeroSection";
import { BrandMarquee } from "../components/BrandMarquee";
import { StatsBar } from "../components/StatsBar";
import { CoursesSection } from "../components/CoursesSection";
import { TestimonialCarousel } from "../components/TestimonialCarousel";
import { ContactSection } from "../components/ContactSection";
import { useAdminData } from "../hooks/useAdminData";
import { Language } from "../types";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("vi");
  const { testimonials } = useAdminData();
  const router = useRouter();
  
  // Note: Admin Mode and Inline Edit logic will be handled later
  const isAdminMode = false;
  const isEditActive = false;

  return (
    <>
      <HeroSection 
        lang={lang} 
        onNavigatePage={(page) => router.push(`/${page}`)} 
        onSelectCourse={(c) => router.push(`/course/${c.id}`)}
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
      />
      <BrandMarquee lang={lang} />
      <StatsBar 
        lang={lang}
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
      />
      <CoursesSection 
        lang={lang}
        onOpenCourse={(c) => router.push(`/course/${c.id}`)}
      />
      <TestimonialCarousel 
        lang={lang}
        testimonials={testimonials}
      />
      <ContactSection 
        lang={lang}
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
      />
    </>
  );
}
