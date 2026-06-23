import { u as useActor, a as useQuery, c as createActor } from "./backend-xriq1k0W.js";
import "./index-ofIKMwah.js";
function useStudents(classFilter) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["students", classFilter ?? null],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStudents(classFilter ?? null);
    },
    enabled: !!actor && !isFetching
  });
}
function useTeachers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["teachers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTeachers();
    },
    enabled: !!actor && !isFetching
  });
}
function useNotices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["notices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotices();
    },
    enabled: !!actor && !isFetching
  });
}
export {
  useTeachers as a,
  useNotices as b,
  useStudents as u
};
