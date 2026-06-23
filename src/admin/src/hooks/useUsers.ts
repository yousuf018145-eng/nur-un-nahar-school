import { createActor, Role } from "../../../../src/frontend/src/backend";
import type { UserSummary } from "../../../../src/frontend/src/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export { Role };
export type { UserSummary };

export function useUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserSummary[]>({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateUserRole() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<unknown, Error, { id: bigint; role: Role }>({
    mutationFn: async ({ id, role }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateUserRole(id, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}
