import { t } from "i18next";
import z from "zod";

export const getFormSchema = () =>
  z.object({
    name: z.string().min(2, {
      message: t("form.nameValidation"),
    }),
    phoneNumber: z.string().min(10, {
      message: t("form.phoneValidation"),
    }),
    location: z.string().min(2, {
      message: t("form.locationValidation"),
    }),
  });
