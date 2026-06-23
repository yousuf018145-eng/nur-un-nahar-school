// Skeleton hooks for attendance — will be wired to backend after next bindgen
import { createActor } from "@/backend";
import type {
  AttendanceInput,
  AttendanceRecord,
  BulkAttendanceInput,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type PersonType = { student: null } | { teacher: null } | { staff: null };

export function useStudentAttendance(date?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AttendanceRecord[]>({
    queryKey: ["attendance", "student", date ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAttendanceByDate(
        date ?? new Date().toISOString().split("T")[0],
        { student: null },
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTeacherAttendance(date?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AttendanceRecord[]>({
    queryKey: ["attendance", "teacher", date ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAttendanceByDate(
        date ?? new Date().toISOString().split("T")[0],
        { teacher: null },
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStaffAttendance(date?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AttendanceRecord[]>({
    queryKey: ["attendance", "staff", date ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAttendanceByDate(
        date ?? new Date().toISOString().split("T")[0],
        { staff: null },
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePersonAttendanceHistory(
  personId: bigint,
  personType: PersonType,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AttendanceRecord[]>({
    queryKey: [
      "attendance",
      "history",
      JSON.stringify(personType),
      personId.toString(),
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAttendanceHistory(personId, personType, null, null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkAttendance() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<AttendanceRecord, Error, AttendanceInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markAttendance(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] }),
  });
}

export function useBulkMarkAttendance() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<AttendanceRecord[], Error, BulkAttendanceInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.bulkMarkAttendance(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] }),
  });
}
