import { createActor } from "@/backend";
import type {
  Notice,
  NoticeInput,
  Student,
  StudentInput,
  Teacher,
  TeacherInput,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Students ────────────────────────────────────────────────────────────────

export function useStudents(classFilter?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Student[]>({
    queryKey: ["students", classFilter ?? null],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStudents(classFilter ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddStudent() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Student, Error, StudentInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.addStudent(input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["students"] }),
  });
}

export function useUpdateStudent() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, { id: bigint; input: StudentInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.updateStudent(id, input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["students"] }),
  });
}

export function useDeleteStudent() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.deleteStudent(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["students"] }),
  });
}

// ─── Teachers ────────────────────────────────────────────────────────────────

export function useTeachers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Teacher[]>({
    queryKey: ["teachers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTeachers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTeacher() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Teacher, Error, TeacherInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.addTeacher(input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teachers"] }),
  });
}

export function useUpdateTeacher() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, { id: bigint; input: TeacherInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.updateTeacher(id, input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teachers"] }),
  });
}

export function useDeleteTeacher() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.deleteTeacher(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teachers"] }),
  });
}

// ─── Notices ─────────────────────────────────────────────────────────────────

export function useNotices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Notice[]>({
    queryKey: ["notices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddNotice() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Notice, Error, NoticeInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.addNotice(input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notices"] }),
  });
}

export function useUpdateNotice() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, { id: bigint; input: NoticeInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.updateNotice(id, input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notices"] }),
  });
}

export function useDeleteNotice() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.deleteNotice(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notices"] }),
  });
}

// ─── Admin auth ───────────────────────────────────────────────────────────────

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}
export const useUpdateStudentPhoto = () => {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      id,
      photoUrl,
    }: { id: bigint; photoUrl: string | null }) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.updateStudentPhoto(id, photoUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
  });
};
