
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { airportSchema } from "./validation/airportValidation";
import type { AirportChargeForm } from "./validation/airportValidation";
import { useAirportCharges } from "./hooks/useAirportCharges";
import type { DefaultValues } from "react-hook-form";
import axios from "axios";

const defaultValues: DefaultValues<AirportChargeForm> = {
  airport: "",
  airportCode: "",
  chargeName: "",
  chargeType: undefined,
  amount: undefined,
  currency: "INR",
};

export default function App() {
  const {
    charges,
    isLoading,
    isError,
    error,
    createCharge,
    deleteCharge,
    isCreating,
    isDeleting,
    deletingId,
    refetch
  } = useAirportCharges();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<AirportChargeForm>({
    resolver: yupResolver(airportSchema),
    defaultValues
  });

  const onSubmit = async (data: AirportChargeForm) => {
    try {
      await createCharge({
        ...data,
        airport: data.airport.trim(),
        airportCode: data.airportCode.trim().toUpperCase(),
        chargeName: data.chargeName.trim(),
        amount: Number(data.amount)
      });
      reset(defaultValues);
      alert("Airport charge added successfully");
    } catch (error) {
  if (axios.isAxiosError(error)) {
    console.error("API Error:", error.response?.data);
    console.error("Status:", error.response?.status);
    console.error("Request URL:", error.config?.url);
    console.error("Full error:", error.message);
    alert(
      error.response?.data?.message ||
      error.message ||
      "Unable to add airport charge"
    );
  } else {
    console.error("Unexpected error:", error);
    alert("Something went wrong");
  }
}
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this charge?")) return;
    try {
      await deleteCharge(id);
      alert("Airport charge deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete airport charge");
    }
  };

  const inputClass = "w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500";
  const errorClass = "mt-1 text-sm text-red-500";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">
          Airport Charges Management
        </h1>
        <form
  onSubmit={handleSubmit(
    onSubmit,
    (errors) => {
      console.log("Form validation errors:", errors);
      alert("Please check the required fields.");
    }
  )}
  className="mb-8 rounded-lg bg-white p-6 shadow-sm"
>
          <h2 className="mb-5 text-lg font-semibold">Add Airport Charge</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-medium">Airport Name</label>
              <input {...register("airport")} className={inputClass} placeholder="Chennai International Airport" />
              {errors.airport && <p className={errorClass}>{errors.airport.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Airport Code</label>
              <input {...register("airportCode", {
                setValueAs: (value: string) => value.toUpperCase()
              })} maxLength={3} className={inputClass} placeholder="MAA" />
              {errors.airportCode && <p className={errorClass}>{errors.airportCode.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Charge Name</label>
              <input {...register("chargeName")} className={inputClass} placeholder="Handling Charges" />
              {errors.chargeName && <p className={errorClass}>{errors.chargeName.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Charge Type</label>
              <select {...register("chargeType")} className={inputClass}>
                <option value="">Select Type</option>
                <option value="IMPORT">Import</option>
                <option value="EXPORT">Export</option>
                <option value="BOTH">Both</option>
              </select>
              {errors.chargeType && <p className={errorClass}>{errors.chargeType.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Amount</label>
              <input type="number" step="0.01" {...register("amount", {
                valueAsNumber: true
              })} className={inputClass} placeholder="1000" />
              {errors.amount && <p className={errorClass}>{errors.amount.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Currency</label>
              <select {...register("currency")} className={inputClass}>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
              </select>
              {errors.currency && <p className={errorClass}>{errors.currency.message}</p>}
            </div>
          </div>
          <button disabled={isCreating} type="submit" className="mt-6 rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
            {isCreating ? "Saving..." : "Add Charge"}
          </button>
        </form>
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="flex items-center justify-between border-b p-5">
            <h2 className="text-lg font-semibold">Airport Charges List</h2>
            <button type="button" onClick={() => refetch()} className="rounded-md border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50">
              Refresh
            </button>
          </div>
          {isLoading ? (
            <p className="p-6 text-gray-500">Loading airport charges...</p>
          ) : isError ? (
            <div className="p-6">
              <p className="text-red-500">Failed to load airport charges.</p>
              <p className="mt-1 text-sm text-gray-500">
                {error instanceof Error ? error.message : "Please try again."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="p-4">Airport</th>
                    <th className="p-4">Code</th>
                    <th className="p-4">Charge Name</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Currency</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {charges.map((charge) => (
                    <tr key={charge._id} className="border-t hover:bg-gray-50">
                      <td className="p-4">{charge.airport}</td>
                      <td className="p-4">{charge.airportCode}</td>
                      <td className="p-4">{charge.chargeName}</td>
                      <td className="p-4">{charge.chargeType}</td>
                      <td className="p-4">{charge.amount.toLocaleString()}</td>
                      <td className="p-4">{charge.currency}</td>
                      <td className="p-4">
                        <button type="button" disabled={isDeleting} onClick={() => handleDelete(charge._id)} className="rounded bg-red-50 px-3 py-1 text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50">
                          {isDeleting && deletingId === charge._id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {charges.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-gray-500">
                        No airport charges found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
