"use client";
import { useState } from "react";
import { SubPageHeader } from "../../components/SubPageHeader";
import { CoursesSection } from "../../components/CoursesSection";
import { SubPageBottomCta } from "../../components/SubPageBottomCta";
import { Language } from "../../types";

export default function CoursesPage() {
  const [lang] = useState<Language>("vi");
  const isAdminMode = false;
  const isEditActive = false;

  return (
    <>
      <SubPageHeader 
        title="Các Khóa Học Đào Tạo"
        lang={lang}
      />
      <CoursesSection 
        lang={lang}
        isEditActive={isAdminMode && isEditActive}
        onEditField={() => {}}
        layout="grid"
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