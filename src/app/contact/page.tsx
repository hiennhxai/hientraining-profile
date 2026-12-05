"use client";
import { useState } from "react";
import { SubPageHeader } from "../../components/SubPageHeader";
import { ContactSection } from "../../components/ContactSection";
import { SubPageBottomCta } from "../../components/SubPageBottomCta";
import { Language } from "../../types";

export default function ContactPage() {
  const [lang] = useState<Language>("vi");
  const isAdminMode = false;
  const isEditActive = false;

  return (
    <>
      <SubPageHeader 
        title="Đăng Ký Tư Vấn"
        lang={lang}
      />
      <ContactSection 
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