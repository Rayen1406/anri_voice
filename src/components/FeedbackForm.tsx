import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { Send, ThumbsDown, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import { RatingStars } from "@/components/RatingStars";
import { CategorySelect } from "@/components/CategorySelect";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { makeFeedbackSchema, type FeedbackFormValues } from "@/lib/schema";
import { submitFeedback } from "@/services/feedback.service";
import { isSupabaseConfigured } from "@/lib/env";
import { MESSAGE_MAX, MESSAGE_MIN, NICKNAME_MAX } from "@/utils/constants";
import type { Category } from "@/types/feedback";

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="text-sm font-medium text-destructive"
          role="alert"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function FeedbackForm({ onSuccess }: { onSuccess: () => void }) {
  const { t } = useTranslation();
  const [submitting, setSubmitting] = useState(false);
  const schema = useMemo(() => makeFeedbackSchema(t), [t]);
  const ratingLabels = t("feedback.ratingLabels", {
    returnObjects: true,
  }) as string[];

  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FeedbackFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      rating: 0,
      message: "",
      nickname: "",
      confirmRespectful: false,
      acceptTerms: false,
    },
    mode: "onTouched",
  });

  const message = watch("message") ?? "";
  const recommend = watch("recommend");

  const onSubmit = async (values: FeedbackFormValues) => {
    if (!isSupabaseConfigured) {
      toast.error(t("feedback.toastNotConfiguredTitle"), {
        description: t("feedback.toastNotConfiguredDesc"),
      });
      return;
    }
    setSubmitting(true);
    try {
      await submitFeedback(values);
      onSuccess();
    } catch (err) {
      toast.error(t("feedback.toastErrorTitle"), {
        description: err instanceof Error ? err.message : t("feedback.toastErrorDesc"),
      });
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
      <div className="space-y-3 text-center">
        <Label className="block text-base">{t("feedback.ratingLabel")}</Label>
        <Controller
          control={control}
          name="rating"
          render={({ field }) => (
            <RatingStars
              value={field.value}
              onChange={field.onChange}
              labels={ratingLabels}
              hint={t("feedback.ratingHint")}
            />
          )}
        />
        <FieldError message={errors.rating?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category" className="text-base">
          {t("feedback.categoryLabel")}
        </Label>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <CategorySelect
              id="category"
              value={field.value as Category | undefined}
              onChange={field.onChange}
            />
          )}
        />
        <FieldError message={errors.category?.message} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="message" className="text-base">
            {t("feedback.messageLabel")}
          </Label>
          <span
            className={cn(
              "text-xs tabular-nums",
              message.length < MESSAGE_MIN
                ? "text-muted-foreground"
                : message.length > MESSAGE_MAX
                  ? "text-destructive"
                  : "text-emerald-600 dark:text-emerald-400",
            )}
          >
            {message.length} / {MESSAGE_MAX}
          </span>
        </div>
        <Textarea
          id="message"
          placeholder={t("feedback.messagePlaceholder")}
          rows={6}
          maxLength={MESSAGE_MAX + 100}
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
        <div className="flex items-center justify-between">
          <FieldError message={errors.message?.message} />
          {message.length > 0 && message.length < MESSAGE_MIN && (
            <span className="text-xs text-muted-foreground">
              {t("feedback.moreToGo", { count: MESSAGE_MIN - message.length })}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-base">{t("feedback.recommendLabel")}</Label>
        <Controller
          control={control}
          name="recommend"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: true, label: t("feedback.yes"), Icon: ThumbsUp },
                { val: false, label: t("feedback.no"), Icon: ThumbsDown },
              ].map(({ val, label, Icon }) => {
                const selected = recommend === val;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => field.onChange(val)}
                    aria-pressed={selected}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border-2 py-3.5 text-sm font-medium transition-all",
                      selected
                        ? val
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "border-destructive bg-destructive/10 text-destructive"
                        : "border-input hover:border-primary/40 hover:bg-accent",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        />
        <FieldError message={errors.recommend?.message} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="nickname" className="text-base">
            {t("feedback.nicknameLabel")}{" "}
            <span className="font-normal text-muted-foreground">
              ({t("common.optional")})
            </span>
          </Label>
          <span className="text-xs tabular-nums text-muted-foreground">
            {(watch("nickname") ?? "").length} / {NICKNAME_MAX}
          </span>
        </div>
        <Input
          id="nickname"
          placeholder={t("feedback.nicknamePlaceholder")}
          maxLength={NICKNAME_MAX}
          {...register("nickname")}
        />
        <FieldError message={errors.nickname?.message} />
      </div>

      <div className="space-y-2">
        <Controller
          control={control}
          name="confirmRespectful"
          render={({ field }) => (
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border bg-muted/30 p-4">
              <Checkbox
                checked={field.value}
                onCheckedChange={(v) => field.onChange(v === true)}
                aria-invalid={Boolean(errors.confirmRespectful)}
                className="mt-0.5"
              />
              <span className="text-sm text-muted-foreground">
                {t("feedback.confirm")}
              </span>
            </label>
          )}
        />
        <FieldError message={errors.confirmRespectful?.message} />
      </div>

      <div className="space-y-2">
        <Controller
          control={control}
          name="acceptTerms"
          render={({ field }) => (
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border bg-muted/30 p-4">
              <Checkbox
                checked={field.value}
                onCheckedChange={(v) => field.onChange(v === true)}
                aria-invalid={Boolean(errors.acceptTerms)}
                className="mt-0.5"
              />
              <span className="text-sm text-muted-foreground">
                <Trans
                  i18nKey="feedback.terms"
                  components={{
                    a: (
                      <Link
                        to="/terms"
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-primary underline underline-offset-2"
                        onClick={(e) => e.stopPropagation()}
                      />
                    ),
                  }}
                />
              </span>
            </label>
          )}
        />
        <FieldError message={errors.acceptTerms?.message} />
      </div>

      <Button
        type="submit"
        variant="gradient"
        size="lg"
        className="w-full"
        disabled={submitting}
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            {t("feedback.submitting")}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {t("feedback.submit")}
          </>
        )}
      </Button>

      {!isSupabaseConfigured && (
        <p className="text-center text-xs text-muted-foreground">
          {t("feedback.notConfigured")}
        </p>
      )}
    </form>
  );
}
