import { Sheet, SheetContent } from "../ui/sheet";
import type { Member } from "../../types/member";
import {
  User,
  Phone,
  Briefcase,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { maskEmail } from "../common/Maskemail";
import { maskPhone } from "../common/Maskphone";

/* ---------- TYPES ---------- */
interface ViewMemberSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: Member | null;
}

/* ---------- SMALL REUSABLE FIELD ---------- */
function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="details-label">{label}</span>
      <span className="details-value">{value || "-"}</span>
    </div>
  );
}



export default function ViewMemberSheet({
  open,
  onOpenChange,
  member,
}: ViewMemberSheetProps) {
  if (!member) return null;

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
          <h2 className="text-lg font-semibold">Practice Details</h2>
        </div>

        <div className="h-[calc(100vh-80px)] overflow-y-auto px-6 py-6 space-y-6">
          {/* ================= PERSONAL INFO ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <User className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-6">
                <Field label="First name" value={member.firstName} />
                <Field label="Middle name" value={member.middleName} />
                <Field label="Last name" value={member.lastName} />
                <Field label="Email" value={maskEmail(member.email)} />
              </div>
            </CardContent>
          </Card>

          {/* ================= CONTACT INFO ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <Phone className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <Field label="Phone number" value={maskPhone(member.phoneNumber)} />
            </CardContent>
          </Card>

          {/* ================= PROFESSIONAL INFO ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <Briefcase className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">Professional Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <Field
                  label="Specialization"
                  value={member.professionalInfo?.specialization}
                />
                <Field
                  label="Role"
                  value={member.professionalInfo?.practitionerType}
                />
              </div>
            </CardContent>
          </Card>

          {/* ================= STATUS ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <ShieldCheck className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Field label="Current status" value={member.status} />
            </CardContent>
          </Card>

          {/* ================= ADDRESS INFO ================= */}
          <Card className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-2 px-0">
              <MapPin className="w-4 h-4 text-brand-500" />
              <CardTitle className="text-sm">Address Information</CardTitle>
            </CardHeader>
            <CardContent>
              {member.addresses && member.addresses.length > 0 ? (
                <div className="space-y-6">
                  {member.addresses.map((address, index) => (
                    <div key={index} className="details-address-box">
                      <div className="grid grid-cols-2 gap-6">
                        <Field label="Address type" value={address.addressType} />
                        <Field label="Country" value={address.country} />
                      </div>

                      <div className="grid grid-cols-3 gap-6">
                        <Field label="State" value={address.state} />
                        <Field label="City" value={address.city} />
                        <Field
                          label="ZIP / Pincode"
                          value={address.zip || address.zipCode}
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-6">
                        <Field label="Street" value={address.street} />
                        <Field label="House No" value={address.houseNo} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-sm text-destructive">
                  No address information available
                </span>
              )}
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}
