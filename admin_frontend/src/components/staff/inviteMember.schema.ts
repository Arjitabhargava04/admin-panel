import { z } from "zod";

/* ---------- ADDRESS ---------- */
export const addressSchema = z.object({
  addressType: z.string().optional(),
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  city: z.string().min(1, "City is required"),
  zip: z.string().optional(),
  zipCode: z.string().optional(),
  street: z.string().optional(),
  house_no: z.string().optional(),
});

/* ---------- MAIN FORM ---------- */
export const inviteMemberSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(3, "First name must be at least 3 characters"),

  middleName: z.string().optional(),

  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(3, "Last name must be at least 3 characters"),

  email: z
    .string()
    .email("Invalid email must include @ and a valid domain (.com, .in, etc.)"),
  phoneNumber: z
    .string()

    // Allow only digits
    .regex(/^[0-9]+$/, "Contact number must contain digits only")

    // Minimum 10 digits
    .min(10, "Contact number must be at least 10 digits")

    // Maximum 15 digits (E.164 standard)
    .max(15, "Contact number cannot exceed 15 digits")

    // Extra professional validation
    .refine((value) => !/^0+$/.test(value), {
      message: "Invalid contact number",
    }),

  specialization: z.string().optional(),

  practitionerType: z.string().optional(),

  addresses: z.array(addressSchema).min(1),
});

export type InviteMemberFormValues = z.infer<typeof inviteMemberSchema>;
