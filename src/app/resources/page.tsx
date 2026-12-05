"use client";
import { useState } from "react";
import { SubPageHeader } from "../../components/SubPageHeader";
import { ResourceLibrarySection } from "../../components/ResourceLibrarySection";
import { SubPageBottomCta } from "../../components/SubPageBottomCta";
import { Language } from "../../types";

export default function ResourcesPage() {
  const [lang] = useState<Language>("vi");
  const isAdminMode = false;
  const isEditActive = false;

  return (
    <>
      <SubPageHeader 
        title="Kho Tài Liệu & Biểu Mẫu Thực Chiến"
        lang={lang}
      />
      <ResourceLibrarySection 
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