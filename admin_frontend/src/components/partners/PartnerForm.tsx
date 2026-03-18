import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

import { partnerSchema, type PartnerFormValues } from "./partner.schema";

import { Input } from "../ui/input";
import { Button } from "../ui/button";
import SearchSelect from "../common/SearchSelect";
import RequiredLabel from "../common/RequiredLabel";

import { useCountries } from "../../hooks/useCountries";
import { useStates } from "../../hooks/useStates";
import { useCities } from "../../hooks/useCities";
import { useTranslation } from "../../language/LanguageContext";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../ui/form";

interface Props {
  onSuccess: () => void;
}

export default function PartnerForm({ onSuccess }: Props) {
  const countries = useCountries();
  const { t } = useTranslation();

  /* ---------- COMMON CLASSES ---------- */
  const inputClass =
    "h-9 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0";

  const selectClass =
    "h-9 w-full rounded-md border px-3 text-sm shadow-none focus:outline-none focus:ring-0";

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      practitionerType: "",
      country: "",
      state: "",
      city: "",
      street: "",
      house_no: "",
      countryCode: "",
    },
  });

  /* ---------- WATCH DEPENDENCIES ---------- */
  const selectedCountry = useWatch({
    control: form.control,
    name: "country",
  });

  const selectedState = useWatch({
    control: form.control,
    name: "state",
  });


  /* ---------- DEPENDENT DATA ---------- */
  const states = useStates(selectedCountry);
  const cities = useCities(selectedCountry, selectedState);

  /* ---------- RESET CASCADE ---------- */
  if (!selectedCountry && form.getValues("state")) {
    form.setValue("state", "");
    form.setValue("city", "");
  }

  if (!selectedState && form.getValues("city")) {
    form.setValue("city", "");
  }

  const onSubmit = async (data: PartnerFormValues) => {
    await axios.post(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/partners`, {
      ...data,
      practitionerType: data.practitionerType || null,
      street: data.street || null,
      house_no: data.house_no || null,
      status: "Active",
    });

    onSuccess();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <h3 className="text-sm font-bold">{t("partnerForm.personalInfo")}</h3>

        <div className="grid grid-cols-2 gap-4">
          {/* ---------- BASIC INFO ---------- */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("partnerForm.partnerName")}</RequiredLabel>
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
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("partnerForm.email")}</RequiredLabel>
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
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("partnerForm.phoneNumber")}</RequiredLabel>
                </FormLabel>
                <FormControl>
                  <Input {...field} className={inputClass} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* ---------- PROVIDER TYPE ---------- */}
          <FormField
            control={form.control}
            name="practitionerType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("partnerForm.providerType")}</FormLabel>
                <FormControl>
                  <select {...field} className={selectClass}>
                    <option value="">{t("partnerForm.select")}</option>
                    <option value="Lab">{t("partnerForm.lab")}</option>
                  </select>
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        {/* ---------- LOCATION ---------- */}
        <h3 className="text-sm font-bold">{t("partnerForm.addresses")}</h3>

        <div className="grid grid-cols-2 gap-4">
          <Controller
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("partnerForm.country")}</RequiredLabel>
                </FormLabel>
                <SearchSelect
                  placeholder={t("partnerForm.country")}
                  value={field.value}
                  onChange={(val) => {
                    field.onChange(val);
                    const countryObj = countries.find((c) => c.name === val);
                    if (countryObj) {
                      form.setValue("countryCode", countryObj.code);
                    }
                    form.setValue("state", "");
                    form.setValue("city", "");
                  }}
                  options={countries.map((c) => ({
                    label: c.name,
                    value: c.name,
                  }))}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("partnerForm.state")}</RequiredLabel>
                </FormLabel>
                <SearchSelect
                  placeholder={t("partnerForm.state")}
                  value={field.value}
                  onChange={(val) => {
                    field.onChange(val);
                    form.setValue("city", "");
                  }}
                  options={states.map((s) => ({
                    label: s,
                    value: s,
                  }))}
                  disabled={!selectedCountry}
                />
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <RequiredLabel>{t("partnerForm.city")}</RequiredLabel>
                </FormLabel>
                <SearchSelect
                  placeholder={t("partnerForm.city")}
                  value={field.value}
                  onChange={field.onChange}
                  options={cities.map((c) => ({
                    label: c,
                    value: c,
                  }))}
                  disabled={!selectedState}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="street"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("partnerForm.street")}</FormLabel>
                <FormControl>
                  <Input {...field} className={inputClass} />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="house_no"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("partnerForm.houseNo")}</FormLabel>
                <FormControl>
                  <Input {...field} className={inputClass} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        {/* ---------- ACTION ---------- */}
        <div className="flex justify-end">
          <Button
            type="submit"
            className="hover:bg-brand-button/80 transition-opacity duration-200 bg-brand-button"
          >
            {t("partnerForm.addPartner")}
          </Button>
        </div>
      </form>
    </Form>
  );
}
