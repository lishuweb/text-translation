import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./resources/en.json";
import ne from "./resources/ne.json";

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: {
      en: { translation: en },
      ne: { translation: ne },
    },
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });
export default i18n;
