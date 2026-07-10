import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Check, Home, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThankYou() {
  const { t } = useTranslation();
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-500/20" />
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-xl shadow-emerald-500/30">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.25, type: "spring", stiffness: 260 }}
          >
            <Check className="h-12 w-12" strokeWidth={3} />
          </motion.span>
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 text-3xl font-bold tracking-tight md:text-4xl"
      >
        {t("thankYou.title")}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-3 max-w-md text-muted-foreground"
      >
        {t("thankYou.subtitle")}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex flex-col gap-3 sm:flex-row"
      >
        <Button asChild variant="gradient" size="lg">
          <Link to="/feedback">
            <RefreshCw className="h-4 w-4" />
            {t("thankYou.submitAnother")}
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/">
            <Home className="h-4 w-4" />
            {t("thankYou.backHome")}
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
