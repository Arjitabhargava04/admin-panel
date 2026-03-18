import { Sheet, SheetContent } from "../ui/sheet";
import PartnerForm from "./PartnerForm";
import { useTranslation } from "../../language/LanguageContext";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export default function PartnerFormSheet({
  open,
  onOpenChange,
  onSuccess,
}: Props) {
  const { t } = useTranslation();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="
          w-full
          sm:w-[700px]
          lg:w-[900px]
          sm:max-w-[700px]
          lg:max-w-[750px]
          h-full
          overflow-hidden
          p-0
        "
      >
        <div className="border-b px-6 py-4 bg-brand-header">
          <h2 className="text-lg font-semibold">{t("partnerFormSheet.title")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("partnerFormSheet.subtitle")}
          </p>
        </div>

        <div className="h-[calc(100vh-80px)] overflow-y-auto px-6 py-6">
          <PartnerForm
            onSuccess={() => {
              onOpenChange(false);
              onSuccess();
            }}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
