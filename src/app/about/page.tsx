"use client";
import { useState } from "react";
import { SubPageHeader } from "../../components/SubPageHeader";
import { AboutSection } from "../../components/AboutSection";
import { SubPageBottomCta } from "../../components/SubPageBottomCta";
import { Language } from "../../types";

export default function AboutPage() {
  const [lang] = useState<Language>("vi");
  const isAdminMode = false;
  const isEditActive = false;

  return (
    <>
      <SubPageHeader 
        title="Câu Chuyện Của Xuân Hiến"
        lang={lang}
      />
      <AboutSection 
        lang={lang}
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
        
        
        
      />
      <SubPageBottomCta 
        lang={lang} 
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
      />
    </>
  );
}