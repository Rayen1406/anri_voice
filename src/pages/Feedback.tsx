import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { FeedbackForm } from "@/components/FeedbackForm";

export default function FeedbackPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-3xl" />
      <div className="container flex flex-col items-center py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 max-w-lg text-center"
        >
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {t("feedback.title")}
          </h1>
          <p className="mt-2 text-muted-foreground">{t("feedback.subtitle")}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="w-full max-w-xl"
        >
          <Card className="shadow-xl shadow-primary/5">
            <CardContent className="p-6 md:p-8">
              <FeedbackForm
                onSuccess={() => navigate("/thank-you", { replace: true })}
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
