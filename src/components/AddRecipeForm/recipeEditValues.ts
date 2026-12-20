import type { RecipeDetails } from "@/types/recipe";

import {
  initialValues,
  type AddedIngredient,
  type AddRecipeFormValues,
} from "./recipeDraft";

export function recipeToFormValues(recipe: RecipeDetails): AddRecipeFormValues {
  return {
    photo: null,
    currentPhoto:
      recipe.thumb || recipe.thumbPublicId
        ? { src: recipe.thumb, publicId: recipe.thumbPublicId }
        : null,
    title: recipe.title,
    description: recipe.description ?? "",
    category: recipe.category.id,
    // Only seed recipes have no time; the default is treated as unchanged.
    time: recipe.time ?? initialValues.time,
    area: recipe.area?.id ?? "",
    ingredient: "",
    quantity: "",
    ingredients: recipe.ingredients.map((ingredient) => ({
      id: ingredient.id,
      name: ingredient.name,
      quantity: ingredient.measure ?? "",
      image: ingredient.img,
    })),
    preparation: recipe.instructions,
  };
}

function serializeIngredients(ingredients: AddedIngredient[]): string {
  return JSON.stringify(
    ingredients.map((ingredient) => ({
      id: ingredient.id,
      ...(ingredient.quantity.trim() && {
        measure: ingredient.quantity.trim(),
      }),
    })),
  );
}

// Only changed fields are sent: a missing field means "no change" for PATCH,
// an empty string clears an optional field. Returns null when nothing changed.
export function buildRecipeUpdateFormData(
  values: AddRecipeFormValues,
  initial: AddRecipeFormValues,
): FormData | null {
  const fields: [string, string | File][] = [];

  const addIfChanged = (name: string, value: string, initialValue: string) => {
    if (value.trim() !== initialValue.trim()) {
      fields.push([name, value.trim()]);
    }
  };

  addIfChanged("title", values.title, initial.title);
  addIfChanged("description", values.description, initial.description);
  addIfChanged("categoryId", values.category, initial.category);
  addIfChanged("time", String(values.time), String(initial.time));
  addIfChanged("areaId", values.area, initial.area);
  addIfChanged("instructions", values.preparation, initial.preparation);

  const ingredients = serializeIngredients(values.ingredients);

  if (ingredients !== serializeIngredients(initial.ingredients)) {
    fields.push(["ingredients", ingredients]);
  }

  if (values.photo) {
    fields.push(["thumb", values.photo]);
  } else if (initial.currentPhoto && !values.currentPhoto) {
    fields.push(["thumb", ""]);
  }

  if (fields.length === 0) {
    return null;
  }

  const formData = new FormData();

  fields.forEach(([name, value]) => formData.append(name, value));

  return formData;
}
