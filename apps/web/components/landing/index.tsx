"use client";

import { useTranslation } from "react-i18next";
import LanguageTranslate from "../translation";
import { Button } from "@workspace/ui/components/button";

export const Landing = () => {
  const { t } = useTranslation();

  const handleForm = () => {
    window.location.href = "/create";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 space-y-4">
      <div className="flex gap-4">
        <LanguageTranslate />
        <Button
          className="bg-blue-700 cursor-pointer hover:bg-blue-600"
          onClick={() => {
            handleForm();
          }}
        >
          {t("form.form")}
        </Button>
      </div>
      <h1 className="text-2xl font-bold">{t("landing.welcome")}</h1>
    </div>
  );
};
