// Skeleton hooks for accounts — will be wired to backend after next bindgen
import { createActor } from "@/backend";
import type {
  AnnualSummary,
  DailyExpense,
  DailyExpenseInput,
  DailyIncome,
  DailyIncomeInput,
  Donation,
  DonationInput,
  FeePayment,
  FeePaymentInput,
  Salary,
  SalaryInput,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useFeePayments(studentId?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FeePayment[]>({
    queryKey: ["fees", studentId?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeePayments(studentId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddFeePayment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<FeePayment, Error, FeePaymentInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addFeePayment(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fees"] }),
  });
}

export function useSalaries(personId?: bigint, year?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Salary[]>({
    queryKey: [
      "salaries",
      personId?.toString() ?? "all",
      year?.toString() ?? "all",
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSalaries(personId ?? null, year ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSalary() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<Salary, Error, SalaryInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addSalary(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["salaries"] }),
  });
}

export function useDonations(year?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Donation[]>({
    queryKey: ["donations", year?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDonations(year ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddDonation() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<Donation, Error, DonationInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addDonation(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["donations"] }),
  });
}

export function useDailyExpenses(fromDate?: string, toDate?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DailyExpense[]>({
    queryKey: ["expenses", fromDate ?? "all", toDate ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDailyExpenses(fromDate ?? null, toDate ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDailyIncomes(fromDate?: string, toDate?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DailyIncome[]>({
    queryKey: ["incomes", fromDate ?? "all", toDate ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDailyIncomes(fromDate ?? null, toDate ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddDailyExpense() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<DailyExpense, Error, DailyExpenseInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addDailyExpense(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] }),
  });
}

export function useAddDailyIncome() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<DailyIncome, Error, DailyIncomeInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addDailyIncome(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["incomes"] }),
  });
}

export function useDeleteFeePayment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFeePayment(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fees"] }),
  });
}

export function useDeleteSalary() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteSalary(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["salaries"] }),
  });
}

export function useDeleteDonation() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteDonation(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["donations"] }),
  });
}

export function useDeleteDailyIncome() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteDailyIncome(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["incomes"] }),
  });
}

export function useDeleteDailyExpense() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteDailyExpense(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] }),
  });
}

export function useAnnualSummary(year?: number) {
  const { actor, isFetching } = useActor(createActor);
  const y = BigInt(year ?? new Date().getFullYear());
  return useQuery<AnnualSummary>({
    queryKey: ["annual-summary", y.toString()],
    queryFn: async () => {
      if (!actor)
        return {
          year: y,
          totalIncome: BigInt(0),
          totalFees: BigInt(0),
          totalDonations: BigInt(0),
          totalExpense: BigInt(0),
          totalSalaries: BigInt(0),
        };
      return actor.getAnnualSummary(y);
    },
    enabled: !!actor && !isFetching,
  });
}
