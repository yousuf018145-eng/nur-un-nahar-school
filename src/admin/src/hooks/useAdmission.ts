import { createActor } from "../../../../src/frontend/src/backend";
import type { IDCardPersonType } from "../../../../src/frontend/src/backend";
import type {
  AdmissionApplication,
  AdmissionApplicationInput,
  IDCard,
  IDCardInput,
} from "../../../../src/frontend/src/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type { IDCardPersonType };

export function useIDCards(personType: IDCardPersonType) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<IDCard[]>({
    queryKey: ["idCards", personType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listIDCards(personType);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIssueIDCard() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<IDCard, Error, IDCardInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.issueIDCard(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["idCards"] }),
  });
}

export function useAdmissionApplications() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AdmissionApplication[]>({
    queryKey: ["admissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAdmissionApplications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitAdmission() {
  const qc = useQueryClient();
  const { actor } = useActor(createActor);
  return useMutation<AdmissionApplication, Error, AdmissionApplicationInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitAdmissionApplication(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admissions"] }),
  });
}

export function useGetAdmissionApplication(id: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AdmissionApplication | null>({
    queryKey: ["admissions", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAdmissionApplication(id);
    },
    enabled: !!actor && !isFetching,
  });
}
