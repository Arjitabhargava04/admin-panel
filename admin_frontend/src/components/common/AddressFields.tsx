import { Controller, type UseFormReturn } from "react-hook-form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

import SearchSelect from "./SearchSelect";
import { useStates } from "../../hooks/useStates";
import { useCities } from "../../hooks/useCities";
import type { Country } from "../../hooks/useCountries";
import { useTranslation } from "../../language/LanguageContext";

import type { InviteMemberFormValues } from "../staff/inviteMember.schema";

/* ---------- TYPES ---------- */

interface AddressFieldsProps {
  form: UseFormReturn<InviteMemberFormValues>;
  index: number;
  countries: Country[];
  remove: (index: number) => void;
  canRemove: boolean;
}

export default function AddressFields({
  form,
  index,
  countries,
  remove,
  canRemove,
}: AddressFieldsProps) {
  const country = form.watch(`addresses.${index}.country`);
  const state = form.watch(`addresses.${index}.state`);

  const states = useStates(country);
  const cities = useCities(country, state);
  const { t } = useTranslation();

  const inputClass =
    "h-9 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0";

  return (
    <div className="space-y-4">
      {/* ---------- ROW 1 : ADDRESS TYPE + COUNTRY ---------- */}
      <div className="grid grid-cols-2 gap-4">
        <Input
          placeholder={t("addressFields.addressType")}
          {...form.register(`addresses.${index}.addressType`)}
          className={inputClass}
        />

        <Controller
          control={form.control}
          name={`addresses.${index}.country`}
          render={({ field }) => (
            <SearchSelect
              placeholder={t("addressFields.country")}
              value={field.value}
              onChange={(v: string) => {
                field.onChange(v);

                // Find and set country code
                const countryObj = countries.find(c => c.name === v);
                if (countryObj) {
                  // @ts-ignore
                  form.setValue(`addresses.${index}.countryCode`, countryObj.code);
                }

                form.setValue(`addresses.${index}.state`, "");
                form.setValue(`addresses.${index}.city`, "");
              }}
              options={countries.map((c) => ({
                label: c.name,
                value: c.name,
              }))}
            />
          )}
        />
      </div>

      {/* ---------- ROW 2 : STATE + CITY ---------- */}
      <div className="grid grid-cols-2 gap-4">
        <Controller
          control={form.control}
          name={`addresses.${index}.state`}
          render={({ field }) => (
            <SearchSelect
              placeholder={t("addressFields.state")}
              value={field.value}
              disabled={!country}
              onChange={(v: string) => {
                field.onChange(v);
                form.setValue(`addresses.${index}.city`, "");
              }}
              options={states.map((s) => ({
                label: s,
                value: s,
              }))}
            />
          )}
        />

        <Controller
          control={form.control}
          name={`addresses.${index}.city`}
          render={({ field }) => (
            <SearchSelect
              placeholder={t("addressFields.city")}
              value={field.value}
              disabled={!state}
              onChange={(v: string) => field.onChange(v)}
              options={cities.map((c) => ({
                label: c,
                value: c,
              }))}
            />
          )}
        />
      </div>

      {/* ---------- ROW 3 : ZIP + STREET ---------- */}
      <div className="grid grid-cols-2 gap-4">
        <Input
          placeholder={t("addressFields.zip")}
          {...form.register(`addresses.${index}.zipCode`)}
          className={inputClass}
        />

        <Input
          placeholder={t("addressFields.street")}
          {...form.register(`addresses.${index}.street`)}
          className={inputClass}
        />
      </div>

      {/* ---------- ROW 4 : HOUSE NO ---------- */}
      <Input
        placeholder={t("addressFields.houseNo")}
        {...form.register(`addresses.${index}.house_no`)}
        className={inputClass + " w-84  text-sm px-2"}
      />

      {/* ---------- ROW 5 : REMOVE BUTTON ---------- */}
      {canRemove && (
        <div>
          <Button
            type="button"
            variant="destructive"
            onClick={() => remove(index)}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            {t("addressFields.removeAddress")}
          </Button>
        </div>
      )}
    </div>
  );
}
