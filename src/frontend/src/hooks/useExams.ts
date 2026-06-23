// Skeleton hooks for exams — will be wired to backend after next bindgen
import { createActor } from "@/backend";
import type {
  AdmitCard,
  AdmitCardInput,
  Exam,
  ExamInput,
  ExamResult,
  ExamResultInput,
  SeatPlan,
  SeatPlanInput,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useExams(classFilter?: string, year?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Exam[]>({
    queryKey: ["exams", classFilter ?? "all", year?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listExams(classFilter ?? null, year ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddExam() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<Exam, Error, ExamInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addExam(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
  });
}

export function useUpdateExam() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, { id: bigint; input: ExamInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateExam(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
  });
}

export function useDeleteExam() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteExam(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
  });
}

export function useExamResults(examId?: bigint, studentId?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ExamResult[]>({
    queryKey: [
      "exam-results",
      examId?.toString() ?? "all",
      studentId?.toString() ?? "all",
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listExamResults(examId ?? null, studentId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddExamResult() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<ExamResult, Error, ExamResultInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addExamResult(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exam-results"] }),
  });
}

export function useDeleteExamResult() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteExamResult(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exam-results"] }),
  });
}

export function useAdmitCards(examId: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AdmitCard[]>({
    queryKey: ["admit-cards", examId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAdmitCards(examId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAdmitCard() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<AdmitCard, Error, AdmitCardInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addAdmitCard(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admit-cards"] }),
  });
}

export function useSeatPlans(examId: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SeatPlan[]>({
    queryKey: ["seat-plans", examId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSeatPlans(examId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetSeatPlan() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<SeatPlan, Error, SeatPlanInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setSeatPlan(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["seat-plans"] }),
  });
}
