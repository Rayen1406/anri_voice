import { z } from "zod";
import type { TFunction } from "i18next";
import { CATEGORIES } from "@/types/feedback";
import { MESSAGE_MAX, MESSAGE_MIN, NICKNAME_MAX } from "@/utils/constants";
import { containsProfanity } from "@/utils/profanity";

/**
 * Build the feedback validation schema with translated messages.
 * Passing `t` keeps error copy in sync with the active language.
 */
export function makeFeedbackSchema(t: TFunction) {
  return z.object({
    rating: z
      .number({ required_error: t("feedback.validation.rating") })
      .int()
      .min(1, t("feedback.validation.rating"))
      .max(5),
    category: z.enum(CATEGORIES, {
      required_error: t("feedback.validation.category"),
    }),
    message: z
      .string()
      .trim()
      .min(MESSAGE_MIN, t("feedback.validation.messageMin", { min: MESSAGE_MIN }))
      .max(MESSAGE_MAX, t("feedback.validation.messageMax", { max: MESSAGE_MAX }))
      .refine((v) => !containsProfanity(v), {
        message: t("feedback.validation.profanity"),
      }),
    recommend: z.boolean({
      required_error: t("feedback.validation.recommend"),
    }),
    nickname: z
      .string()
      .trim()
      .max(NICKNAME_MAX, t("feedback.validation.nicknameMax", { max: NICKNAME_MAX }))
      .refine((v) => !v || !containsProfanity(v), {
        message: t("feedback.validation.profanity"),
      })
      .optional(),
    confirmRespectful: z
      .boolean()
      .refine((v) => v, { message: t("feedback.validation.confirm") }),
    acceptTerms: z
      .boolean()
      .refine((v) => v, { message: t("feedback.validation.terms") }),
  });
}

export type FeedbackFormValues = z.infer<ReturnType<typeof makeFeedbackSchema>>;
export type FeedbackFormOutput = FeedbackFormValues;

/** Build the admin login schema with translated messages. */
export function makeLoginSchema(t: TFunction) {
  return z.object({
    email: z.string().trim().email(t("admin.login.emailInvalid")),
    password: z.string().min(6, t("admin.login.passwordMin")),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof makeLoginSchema>>;
