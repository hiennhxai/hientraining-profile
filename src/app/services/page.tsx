"use client";
import { useState } from "react";
import { SubPageHeader } from "../../components/SubPageHeader";
import { ServicesSection } from "../../components/ServicesSection";
import { SubPageBottomCta } from "../../components/SubPageBottomCta";
import { Language } from "../../types";

export default function ServicesPage() {
  const [lang] = useState<Language>("vi");
  const isAdminMode = false;
  const isEditActive = false;

  return (
    <>
      <SubPageHeader 
        title="Dịch Vụ Studio & Truyền Thông"
        lang={lang}
      />
      <ServicesSection 
        lang={lang}
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
        isSubpage={true}
      />
      <SubPageBottomCta 
        lang={lang} 
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
      />
    </>
  );
}