
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AirportCharge } from "../types/airport.types";
import type { AirportChargeForm } from "../validation/airportValidation";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});
const AIRPORT_KEY = ["airport-charges"];
// GET API
const getAirportCharges = async (): Promise<AirportCharge[]> => {
  const response = await api.get("/");
  const result = response.data;
  return Array.isArray(result) ? result : result.data ?? [];
};
// CREATE API
const createAirportCharge = async (data: AirportChargeForm) => {
  const response = await api.post("/", data);
  return response.data;
};
// DELETE API
const deleteAirportCharge = async (id: string) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
// CUSTOM HOOK
export const useAirportCharges = () => {
  const queryClient = useQueryClient();
  // GET QUERY
  const chargesQuery = useQuery({
    queryKey: AIRPORT_KEY,
    queryFn: getAirportCharges
  });
  // CREATE MUTATION
  const createMutation = useMutation({
    mutationFn: createAirportCharge,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: AIRPORT_KEY
      });
    }
  });
  // DELETE MUTATION
  const deleteMutation = useMutation({
    mutationFn: deleteAirportCharge,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: AIRPORT_KEY
      });
    }
  });

  console.log("API URL:", import.meta.env.VITE_API_URL);
  return {
    charges: chargesQuery.data ?? [],
    isLoading: chargesQuery.isLoading,
    isError: chargesQuery.isError,
    error: chargesQuery.error,
    refetch: chargesQuery.refetch,
    createCharge: createMutation.mutateAsync,
    deleteCharge: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isDeleting: deleteMutation.isPending,
    deletingId: deleteMutation.variables
  };
};
