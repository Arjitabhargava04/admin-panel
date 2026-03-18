import { Sheet, SheetContent } from "../ui/sheet";
import type { Partner } from "../../types/partner";
import {
  User,
  Phone,
  Briefcase,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../ui/card";
import { maskEmail } from "../common/Maskemail";
import { maskPhone } from "../common/Maskphone";
import { useTranslation } from "../../language/LanguageContext";

interface ViewPartnerSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  partner: Partner | null;
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="details-label">{label}</span>
      <span className="details-value">{value || "-"}</span>
    </div>
  );
}

export default function ViewPartnerSheet({
  open,
  onOpenChange,
  partner,
}: ViewPartnerSheetProps) {
  const { t } = useTranslation();

  if (!partner) return null;

  const address = partner.addresses?.[0];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="
          w-full
          sm:w-[700px]
          lg:w-[500px]
          sm:max-w-[700px]
          lg:max-w-[900px]
          h-full
          overflow-hidden
          p-0
        "
      >
        {/* HEADER */}
        <div className="border-b px-6 py-4 bg-brand-header">
          <h2 className="text-lg font-semibold">{t("viewPartner.title")}</h2>
        </div>

        <div className="h-[calc(100vh-80px)] overflow-y-auto px-6 py-6 space-y-6">
          {/* ================= BASIC INFO ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <User className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">{t("viewPartner.basicInfo")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Field label={t("viewPartner.partnerName")} value={partner.name} />
              <Field label={t("viewPartner.email")} value={maskEmail(partner.email)} />
            </CardContent>
          </Card>

          {/* ================= CONTACT INFO ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <Phone className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">{t("viewPartner.contactInfo")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Field label={t("viewPartner.phoneNumber")} value={maskPhone(partner.phoneNumber)} />
            </CardContent>
          </Card>

          {/* ================= PROFESSIONAL INFO ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <Briefcase className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">{t("viewPartner.professionalInfo")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Field
                label={t("viewPartner.producerType")}
                value={partner.practitionerType}
              />
            </CardContent>
          </Card>

          {/* ================= STATUS ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <ShieldCheck className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">{t("viewPartner.status")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Field label={t("viewPartner.currentStatus")} value={partner.status} />
            </CardContent>
          </Card>

          {/* ================= ADDRESS ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <MapPin className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">{t("viewPartner.addressInfo")}</CardTitle>
            </CardHeader>
            <CardContent>
              {address ? (
                <div className="details-address-box">
                  <Field label={t("viewPartner.country")} value={address.country} />

                  <div className="grid grid-cols-2 gap-6">
                    <Field label={t("viewPartner.state")} value={address.state} />
                    <Field label={t("viewPartner.city")} value={address.city} />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <Field label={t("viewPartner.street")} value={address.street} />
                    <Field label={t("viewPartner.houseNo")} value={address.houseNo} />
                  </div>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">
                  {t("viewPartner.noAddress")}
                </span>
              )}
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}
