import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Eye,
  Lock,
  MessageSquare,
  PenLine,
  Send,
  ShieldCheck,
  UserX,
  type LucideIcon,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const REASON_ICONS: LucideIcon[] = [UserX, Lock, MessageSquare];
const STEP_ICONS: LucideIcon[] = [PenLine, Send, Eye];

interface TextItem {
  title: string;
  body: string;
}
interface FaqEntry {
  q: string;
  a: string;
}

function FaqItem({ q, a }: FaqEntry) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border bg-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-5 text-sm text-muted-foreground">{a}</p>
      </motion.div>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="container scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          {eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const { t } = useTranslation();
  const reasons = t("home.why.reasons", { returnObjects: true }) as TextItem[];
  const steps = t("home.how.steps", { returnObjects: true }) as TextItem[];
  const faqs = t("home.faq.items", { returnObjects: true }) as FaqEntry[];

  return (
    <>
      <Hero />

      <Section
        id="why-anonymous"
        eyebrow={t("home.why.eyebrow")}
        title={t("home.why.title")}
        subtitle={t("home.why.subtitle")}
      >
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = REASON_ICONS[i] ?? UserX;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-semibold">{r.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <div className="border-y border-border/60 bg-muted/20">
        <Section
          id="how-it-works"
          eyebrow={t("home.how.eyebrow")}
          title={t("home.how.title")}
          subtitle={t("home.how.subtitle")}
        >
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? PenLine;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="relative rounded-xl border bg-card p-6"
                >
                  <span className="absolute end-5 top-5 text-4xl font-bold text-muted-foreground/15">
                    0{i + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-md shadow-primary/25">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </motion.div>
              );
            })}
          </div>
        </Section>
      </div>

      <Section
        id="faq"
        eyebrow={t("home.faq.eyebrow")}
        title={t("home.faq.title")}
        subtitle={t("home.faq.subtitle")}
      >
        <div className="mx-auto max-w-2xl space-y-3">
          {faqs.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </Section>

      <section className="container pb-24">
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-6 py-14 text-center text-white md:py-20">
          <div className="absolute inset-0 -z-0 bg-grid opacity-10" />
          <div className="relative z-10 mx-auto max-w-xl">
            <ShieldCheck className="mx-auto h-10 w-10" />
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">{t("home.cta.title")}</h2>
            <p className="mt-3 text-white/85">{t("home.cta.subtitle")}</p>
            <Button
              asChild
              size="lg"
              className="mt-7 bg-white text-primary hover:bg-white/90"
            >
              <Link to="/feedback">{t("home.cta.button")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
