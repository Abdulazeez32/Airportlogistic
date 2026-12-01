import * as yup from "yup";

export const airportSchema = yup.object({
  airport: yup.string().trim().required("Airport name is required"),
  airportCode: yup.string().trim().uppercase().required("Airport code is required"),
  chargeName: yup.string().trim().required("Charge name is required"),
  chargeType: yup
    .mixed<"IMPORT" | "EXPORT" | "BOTH">()
    .oneOf(["IMPORT", "EXPORT", "BOTH"], "Select a valid charge type")
    .required("Charge type is required"),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than 0")
    .required("Amount is required"),
  currency: yup
    .mixed<"INR" | "USD">()
    .oneOf(["INR", "USD"], "Select a valid currency")
    .required("Currency is required"),
});

export type AirportChargeForm = yup.InferType<typeof airportSchema>;