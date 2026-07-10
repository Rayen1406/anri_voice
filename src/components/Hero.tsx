import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute left-1/2 top-[-10%] -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500/25 via-purple-500/20 to-pink-500/20 blur-3xl" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container flex flex-col items-center py-20 text-center md:py-28"
      >
        <motion.span
          variants={item}
          className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur"
        >
          <ShieldCheck className="h-4 w-4 text-primary" />
          {t("hero.badge")}
        </motion.span>

        <motion.h1
          variants={item}
          className="max-w-3xl text-balance text-5xl font-extrabold tracking-tight md:text-7xl"
        >
          {t("hero.titlePre")}{" "}
          <span className="text-gradient">{t("hero.titleHighlight")}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-balance text-lg text-muted-foreground md:text-xl"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gradient" size="lg">
            <Link to="/feedback">
              <Sparkles className="h-4 w-4" />
              {t("hero.giveFeedback")}
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#how-it-works">
              {t("hero.learnMore")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
