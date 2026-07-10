import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-7xl font-extrabold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-bold">{t("notFound.title")}</h1>
      <p className="mt-2 max-w-sm text-muted-foreground">{t("notFound.subtitle")}</p>
      <Button asChild variant="gradient" size="lg" className="mt-7">
        <Link to="/">{t("notFound.button")}</Link>
      </Button>
    </div>
  );
}
