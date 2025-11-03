"use client";

import { useTranslation } from "react-i18next";
import { Button } from "@workspace/ui/components/button";

const LanguageTranslate = () => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = async () => {
    const newLang = i18n.language === "en" ? "ne" : "en";
    await i18n.changeLanguage(newLang);
  };

  return (
    <div className="flex justify-end items-center" onClick={toggleLanguage}>
      <Button className="cursor-pointer hover:bg-gray-700">
        {i18n.language === "en" ? "नेपाली" : "English"}
      </Button>
    </div>
  );
};

export default LanguageTranslate;
