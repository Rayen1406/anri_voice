import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Logo } from "@/components/Logo";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border/60 bg-muted/20">
      <div className="container flex flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <Logo />
          <p className="text-sm text-muted-foreground">{t("footer.tagline")}</p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-foreground">
            {t("nav.home")}
          </Link>
          <Link to="/feedback" className="transition-colors hover:text-foreground">
            {t("nav.feedback")}
          </Link>
          <Link to="/gallery" className="transition-colors hover:text-foreground">
            {t("nav.gallery")}
          </Link>
          <Link to="/terms" className="transition-colors hover:text-foreground">
            {t("nav.terms")}
          </Link>
          <Link to="/admin" className="transition-colors hover:text-foreground">
            {t("nav.admin")}
          </Link>
        </nav>
      </div>
      <div className="border-t border-border/60 py-4">
        <p className="container text-center text-xs text-muted-foreground">
          {t("footer.rights", { year })}
        </p>
      </div>
    </footer>
  );
}
