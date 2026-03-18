import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AddressFields from "../common/AddressFields";
import RequiredLabel from "../common/RequiredLabel";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../ui/form";

import { Input } from "../ui/input";
import { Button } from "../ui/button";
import SearchSelect from "../common/SearchSelect";

import { useCountries } from "../../hooks/useCountries";
import { useCountryCodes } from "../../hooks/useCountryCodes";
import { useTranslation } from "../../language/LanguageContext";

import {
  inviteMemberSchema,
  type InviteMemberFormValues,
} from "../staff/inviteMember.schema";

export default function InviteMemberForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const inputClass =
    "h-9 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0";

  const selectClass =
    "h-9 w-full rounded-md border px-3 text-sm shadow-none focus:outline-none focus:ring-0";

  const { t } = useTranslation();

  const form = useForm<InviteMemberFormValues>({
    resolver: zodResolver(inviteMemberSchema),
    defaultValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      countryCode: "",
      phoneNumber: "",
      specialization: "",
      practitionerType: "",
      addresses: [
        {
          addressType: "",
          country: "",
          state: "",
          city: "",
          zipCode: "",
          street: "",
          house_no: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "addresses",
  });

  const countries = useCountries();
  const countryCodes = useCountryCodes();

  const onSubmit = async (data: InviteMemberFormValues) => {
    const payload = {
      firstName: data.firstName,
      middleName: data.middleName || null,
      lastName: data.lastName,
      email: data.email,
      phoneNumber: `${data.countryCode}${data.phoneNumber}`,
      specialization: data.specialization || null,
      practitionerType: data.practitionerType || null,
      status: "Active",
      addresses: data.addresses.map((addr) => ({
        addressType: addr.addressType,
        country: addr.country,
        state: addr.state,
        city: addr.city,
        zipCode: addr.zipCode,
        street: addr.street,
        house_no: addr.house_no,
        countryCode: addr.countryCode,
      })),
    };

    await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/members`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    form.reset();
    onSuccess?.();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* ---------- PERSONAL INFO ---------- */}
        <h3 className="text-sm font-bold">{t("inviteMemberForm.personalInfo")}</h3>

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("inviteMemberForm.firstName")}</RequiredLabel>
                </FormLabel>
                <FormControl>
                  <Input {...field} className={inputClass} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="middleName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("inviteMemberForm.middleName")}</FormLabel>
                <FormControl>
                  <Input {...field} className={inputClass} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("inviteMemberForm.lastName")}</RequiredLabel>
                </FormLabel>
                <FormControl>
                  <Input {...field} className={inputClass} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("inviteMemberForm.email")}</RequiredLabel>
                </FormLabel>
                <FormControl>
                  <Input {...field} className={inputClass} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="col-span-1 flex gap-4">
            <div className="w-[120px]">
              <FormField
                control={form.control}
                name="countryCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <RequiredLabel>{t("inviteMemberForm.code")}</RequiredLabel>
                    </FormLabel>
                    <FormControl>
                      <SearchSelect
                        value={field.value}
                        onChange={field.onChange}
                        options={countryCodes}
                        placeholder="+1"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex-1">
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <RequiredLabel>{t("inviteMemberForm.phoneNumber")}</RequiredLabel>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} className={inputClass} maxLength={14} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </div>

        {/* ---------- PROFESSIONAL INFO ---------- */}
        <h3 className="text-sm font-bold">{t("inviteMemberForm.professionalInfo")}</h3>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="specialization"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("inviteMemberForm.specialization")}</FormLabel>
                <FormControl>
                  <select {...field} className={selectClass}>
                    <option value="">{t("inviteMemberForm.select")}</option>
                    <option>{t("inviteMemberForm.generalDentist")}</option>
                    <option>{t("inviteMemberForm.orthodontist")}</option>
                    <option>{t("inviteMemberForm.endodontics")}</option>
                    <option>{t("inviteMemberForm.periodontist")}</option>
                    <option>{t("inviteMemberForm.dentalAnesthesiology")}</option>
                    <option>{t("inviteMemberForm.dentistry")}</option>
                  </select>
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="practitionerType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("inviteMemberForm.providerType")}</FormLabel>
                <FormControl>
                  <select {...field} className={selectClass}>
                    <option value="">{t("inviteMemberForm.select")}</option>
                    <option>{t("inviteMemberForm.practice")}</option>
                  </select>
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        {/* ---------- ADDRESSES (FLAT LIKE PARTNER FORM) ---------- */}
        <h3 className="text-sm font-bold">{t("inviteMemberForm.addresses")}</h3>

        {fields.map((item, index) => (
          <AddressFields
            key={item.id}
            form={form}
            index={index}
            countries={countries}
            remove={remove}
            canRemove={fields.length > 1}
          />
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={() =>
            append({
              addressType: "",
              country: "",
              state: "",
              city: "",
              zipCode: "",
              street: "",
              house_no: "",
            })
          }
        >
          {t("inviteMemberForm.addAnotherAddress")}
        </Button>

        {/* ---------- ACTION ---------- */}
        <div className="flex justify-end">
          <Button
            type="submit"
            className="hover:bg-brand-button/80 transition-opacity duration-200 bg-brand-button"
          >
            {t("inviteMemberForm.invitePractice")}
          </Button>
        </div>
      </form>
    </Form>
  );
}
