import { create } from "zustand";

import type { ProfileRecipeTab } from "@/hooks/useProfileRecipes";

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

// The modal type and its payload live together, so a payload can never
// outlive (or mismatch) the modal it belongs to.
export type ActiveModal =
  | { type: "signIn" }
  | { type: "signUp" }
  | { type: "logOut" }
  | { type: "removeRecipe"; payload: RemoveRecipePayload }
  | { type: "unfollowUser"; payload: UnfollowUserPayload };

export type ModalType = ActiveModal["type"];

type PayloadlessModalType = Exclude<ActiveModal, { payload: unknown }>["type"];

export interface ModalState {
  modal: ActiveModal | null;
  openModal: (modal: PayloadlessModalType | ActiveModal) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  modal: null,
  openModal: (modal) =>
    set({ modal: typeof modal === "string" ? { type: modal } : modal }),
  closeModal: () => set({ modal: null }),
}));
