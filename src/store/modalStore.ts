import { create } from "zustand";

import type { ProfileRecipeTab } from "@/hooks/useProfileRecipes";

export type ModalType =
  "signIn" | "signUp" | "logOut" | "removeRecipe" | "unfollowUser";

export interface RemoveRecipePayload {
  recipeId: string;
  title: string;
  profileId: string;
  tab: ProfileRecipeTab;
}

export interface UnfollowUserPayload {
  userId: string;
  name: string;
}

export interface ModalState {
  activeModal: ModalType | null;
  removeRecipe: RemoveRecipePayload | null;
  unfollowUser: UnfollowUserPayload | null;
  openModal: (modal: ModalType) => void;
  openRemoveRecipeModal: (payload: RemoveRecipePayload) => void;
  openUnfollowUserModal: (payload: UnfollowUserPayload) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  activeModal: null,
  removeRecipe: null,
  unfollowUser: null,
  openModal: (modal) => set({ activeModal: modal }),
  openRemoveRecipeModal: (payload) =>
    set({ activeModal: "removeRecipe", removeRecipe: payload }),
  openUnfollowUserModal: (payload) =>
    set({ activeModal: "unfollowUser", unfollowUser: payload }),
  closeModal: () =>
    set({ activeModal: null, removeRecipe: null, unfollowUser: null }),
}));
