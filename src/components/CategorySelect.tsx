import { useTranslation } from "react-i18next";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, type Category } from "@/types/feedback";

interface CategorySelectProps {
  value?: Category;
  onChange: (value: Category) => void;
  id?: string;
  placeholder?: string;
  includeAll?: boolean;
  allLabel?: string;
}

export function CategorySelect({
  value,
  onChange,
  id,
  placeholder,
  includeAll = false,
  allLabel,
}: CategorySelectProps) {
  const { t } = useTranslation();
  return (
    <Select value={value} onValueChange={(v) => onChange(v as Category)}>
      <SelectTrigger id={id} aria-label={t("feedback.categoryLabel")}>
        <SelectValue placeholder={placeholder ?? t("feedback.categoryPlaceholder")} />
      </SelectTrigger>
      <SelectContent>
        {includeAll && (
          <SelectItem value="all">
            {allLabel ?? t("admin.dashboard.filters.allCategories")}
          </SelectItem>
        )}
        {CATEGORIES.map((category) => (
          <SelectItem key={category} value={category}>
            {t(`categories.${category}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
