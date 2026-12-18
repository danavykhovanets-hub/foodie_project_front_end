import * as Yup from "yup";

const idPattern = /^[a-zA-Z0-9]{20,30}$/;

const quantityPattern = /^[\p{L}0-9½¼¾⅓⅔⅛⅜⅝⅞ .,/%-]+$/u;
const quantityContentPattern = /[\p{L}0-9½¼¾⅓⅔⅛⅜⅝⅞]/u;

const createQuantitySchema = (requiredMessage: string) =>
  Yup.string()
    .trim()
    .required(requiredMessage)
    .max(50, "Quantity must be at most 50 characters")
    .matches(quantityPattern, {
      message: "Quantity contains invalid characters",
      excludeEmptyString: true,
    })
    .matches(quantityContentPattern, {
      message: "Quantity must contain a number or a letter",
      excludeEmptyString: true,
    });

export const addRecipeValidationSchema = Yup.object({
  photo: Yup.mixed<File>().required("Recipe photo is required"),

  title: Yup.string()
    .trim()
    .required("Recipe name is required")
    .max(100, "Recipe name must be at most 100 characters"),

  description: Yup.string()
    .trim()
    .required("Description is required")
    .max(200, "Description must be at most 200 characters"),

  category: Yup.string().required("Category is required").matches(idPattern, {
    message: "Invalid category",
    excludeEmptyString: true,
  }),

  time: Yup.number()
    .typeError("Cooking time must be a number")
    .required("Cooking time is required")
    .integer("Cooking time must be a whole number")
    .min(1, "Cooking time must be at least 1 minute")
    .max(600, "Cooking time must be at most 600 minutes"),

  area: Yup.string().required("Area is required").matches(idPattern, {
    message: "Invalid area",
    excludeEmptyString: true,
  }),

  ingredients: Yup.array()
    .of(
      Yup.object({
        id: Yup.string().required("Ingredient is required").matches(idPattern, {
          message: "Invalid ingredient",
          excludeEmptyString: true,
        }),

        quantity: createQuantitySchema("Quantity is required"),
      }),
    )
    .required("Ingredients are required")
    .min(1, "At least one ingredient is required")
    .max(30, "At most 30 ingredients are allowed")
    .test(
      "unique-ingredients",
      "Ingredients must not repeat",
      (ingredients) =>
        !ingredients ||
        new Set(ingredients.map((ingredient) => ingredient.id)).size ===
          ingredients.length,
    ),

  preparation: Yup.string()
    .trim()
    .required("Recipe preparation is required")
    .max(1000, "Recipe preparation must be at most 1000 characters"),
});

export const ingredientValidationSchema = Yup.object({
  ingredient: Yup.string().required("Select an ingredient").matches(idPattern, {
    message: "Invalid ingredient",
    excludeEmptyString: true,
  }),

  quantity: createQuantitySchema("Enter quantity"),
});
