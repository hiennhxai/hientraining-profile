"use client";
import { useState } from "react";
import { SubPageHeader } from "../../components/SubPageHeader";
import { ContactSection } from "../../components/ContactSection";
import { SubPageBottomCta } from "../../components/SubPageBottomCta";
import { Language } from "../../types";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const [lang] = useState<Language>("vi");
  const router = useRouter();
  const isAdminMode = false;
  const isEditActive = false;

  return (
    <>
      <SubPageHeader 
        title="Đăng Ký Tư Vấn"
        lang={lang}
        onBackToHome={() => router.push("/")}
      />
      <ContactSection 
        lang={lang}
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
        
        
        
      />
      <SubPageBottomCta 
        lang={lang} 
        onNavigatePage={(page) => router.push(page === "home" ? "/" : `/${page}`)} 
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
      />
    </>
  );
}