import { RECIPE_DRAFT_KEY } from "@/constants/localStorage";

export type AddedIngredient = {
  id: string;
  name: string;
  quantity: string;
  image?: string | null;
};

export type AddRecipeFormValues = {
  photo: File | null;
  title: string;
  description: string;
  category: string;
  time: number;
  area: string;
  ingredient: string;
  quantity: string;
  ingredients: AddedIngredient[];
  preparation: string;
  // Edit mode only: the saved recipe photo; never stored in the draft.
  currentPhoto?: { src: string | null; publicId: string | null } | null;
};

type RecipeDraft = Omit<AddRecipeFormValues, "photo">;

export const initialValues: AddRecipeFormValues = {
  photo: null,
  title: "",
  description: "",
  category: "",
  time: 10,
  area: "",
  ingredient: "",
  quantity: "",
  ingredients: [],
  preparation: "",
};

function isAddedIngredient(value: unknown): value is AddedIngredient {
  if (!value || typeof value !== "object") {
    return false;
  }

  const ingredient = value as Partial<AddedIngredient>;

  return (
    typeof ingredient.id === "string" &&
    typeof ingredient.name === "string" &&
    typeof ingredient.quantity === "string" &&
    (ingredient.image === undefined ||
      ingredient.image === null ||
      typeof ingredient.image === "string")
  );
}

export function loadRecipeDraft(): AddRecipeFormValues {
  if (typeof window === "undefined") {
    return initialValues;
  }

  try {
    const storedDraft = localStorage.getItem(RECIPE_DRAFT_KEY);

    if (!storedDraft) {
      return initialValues;
    }

    const draft = JSON.parse(storedDraft) as Partial<RecipeDraft>;

    return {
      photo: null,
      title: typeof draft.title === "string" ? draft.title : "",
      description:
        typeof draft.description === "string" ? draft.description : "",
      category: typeof draft.category === "string" ? draft.category : "",
      time:
        typeof draft.time === "number" &&
        Number.isInteger(draft.time) &&
        draft.time >= 1 &&
        draft.time <= 600
          ? draft.time
          : initialValues.time,
      area: typeof draft.area === "string" ? draft.area : "",
      ingredient: typeof draft.ingredient === "string" ? draft.ingredient : "",
      quantity: typeof draft.quantity === "string" ? draft.quantity : "",
      ingredients: Array.isArray(draft.ingredients)
        ? draft.ingredients.filter(isAddedIngredient).slice(0, 30)
        : [],
      preparation:
        typeof draft.preparation === "string" ? draft.preparation : "",
    };
  } catch {
    // Ignore invalid or unavailable local storage.
    return initialValues;
  }
}

export function saveRecipeDraft(values: AddRecipeFormValues): void {
  if (typeof window === "undefined") {
    return;
  }

  const draft: RecipeDraft = {
    title: values.title,
    description: values.description,
    category: values.category,
    time: values.time,
    area: values.area,
    ingredient: values.ingredient,
    quantity: values.quantity,
    ingredients: values.ingredients,
    preparation: values.preparation,
  };

  const isEmpty =
    !draft.title &&
    !draft.description &&
    !draft.category &&
    draft.time === initialValues.time &&
    !draft.area &&
    !draft.ingredient &&
    !draft.quantity &&
    draft.ingredients.length === 0 &&
    !draft.preparation;

  if (isEmpty) {
    clearRecipeDraft();
    return;
  }

  try {
    localStorage.setItem(RECIPE_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Keep the form usable if local storage is unavailable.
  }
}

export function clearRecipeDraft(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.removeItem(RECIPE_DRAFT_KEY);
  } catch {
    // Keep the form usable if local storage is unavailable.
  }
}
