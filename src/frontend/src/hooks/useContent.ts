import { createActor } from "@/backend";
import type {
  ArticleInput,
  FaqInput,
  GalleryImageInput,
  SliderImageInput,
  StaffMemberInput,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Query hooks ─────────────────────────────────────────────────────────────

export function useArticles() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["articles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useArticle(id: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["article", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getArticle(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFaqs() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaqs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSliderImages() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["sliderImages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSliderImages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGalleryImages() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["galleryImages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listGalleryImages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStaffMembers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["staffMembers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStaffMembers();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Article mutations ───────────────────────────────────────────────────────

export function useAddArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ArticleInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addArticle(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["articles"] }),
  });
}

export function useUpdateArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: ArticleInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateArticle(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["articles"] }),
  });
}

export function useDeleteArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteArticle(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["articles"] }),
  });
}

// ─── FAQ mutations ───────────────────────────────────────────────────────────

export function useAddFaq() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: FaqInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addFaq(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["faqs"] }),
  });
}

export function useUpdateFaq() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: FaqInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFaq(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["faqs"] }),
  });
}

export function useDeleteFaq() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFaq(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["faqs"] }),
  });
}

// ─── SliderImage mutations ───────────────────────────────────────────────────

export function useAddSliderImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: SliderImageInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addSliderImage(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sliderImages"] }),
  });
}

export function useUpdateSliderImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: SliderImageInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSliderImage(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sliderImages"] }),
  });
}

export function useDeleteSliderImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteSliderImage(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sliderImages"] }),
  });
}

// ─── GalleryImage mutations ──────────────────────────────────────────────────

export function useAddGalleryImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: GalleryImageInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addGalleryImage(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["galleryImages"] }),
  });
}

export function useUpdateGalleryImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: GalleryImageInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateGalleryImage(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["galleryImages"] }),
  });
}

export function useDeleteGalleryImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteGalleryImage(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["galleryImages"] }),
  });
}

// ─── StaffMember mutations ───────────────────────────────────────────────────

export function useAddStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: StaffMemberInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addStaffMember(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staffMembers"] }),
  });
}

export function useUpdateStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: StaffMemberInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateStaffMember(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staffMembers"] }),
  });
}

export function useDeleteStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteStaffMember(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staffMembers"] }),
  });
}
