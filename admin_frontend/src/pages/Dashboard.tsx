import { useTranslation } from "../language/LanguageContext";

export default function Dashboard() {
  const { t } = useTranslation();

  return (
    <div>
      <h2 className="text-2xl font-semibold">{t("dashboard.title")}</h2>
      <p className="text-muted-foreground mt-2">
        {t("dashboard.noData")}
      </p>
    </div>
  );
}
