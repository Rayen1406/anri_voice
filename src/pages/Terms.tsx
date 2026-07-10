import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

interface Clause {
  heading: string;
  body: string;
}

export default function Terms() {
  const { t } = useTranslation();
  const clauses = t("terms.sections", { returnObjects: true }) as Clause[];

  return (
    <div className="container max-w-3xl py-14 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
          {t("terms.title")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("terms.updated", { date: "July 2026" })}
        </p>
        <p className="mt-4 text-muted-foreground">{t("terms.intro")}</p>
      </motion.div>

      <div className="mt-10 space-y-8">
        {clauses.map((clause, i) => (
          <motion.section
            key={clause.heading}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3) }}
          >
            <h2 className="text-lg font-semibold">
              {i + 1}. {clause.heading}
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {clause.body}
            </p>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
