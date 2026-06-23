import { u as useActor, a as useQuery, c as createActor } from "./backend-xriq1k0W.js";
import "./index-ofIKMwah.js";
function useArticles() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["articles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listArticles();
    },
    enabled: !!actor && !isFetching
  });
}
function useArticle(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["article", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getArticle(id);
    },
    enabled: !!actor && !isFetching
  });
}
function useFaqs() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaqs();
    },
    enabled: !!actor && !isFetching
  });
}
function useGalleryImages() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["galleryImages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listGalleryImages();
    },
    enabled: !!actor && !isFetching
  });
}
function useStaffMembers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["staffMembers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStaffMembers();
    },
    enabled: !!actor && !isFetching
  });
}
export {
  useArticle as a,
  useGalleryImages as b,
  useFaqs as c,
  useStaffMembers as d,
  useArticles as u
};
