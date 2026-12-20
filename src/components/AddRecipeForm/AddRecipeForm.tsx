"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Formik, Form, Field, useFormikContext } from "formik";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ValidationError } from "yup";
import toast from "react-hot-toast";

import PhotoUpload from "@/components/common/PhotoUpload";
import Dropdown from "@/components/common/Dropdown/Dropdown";
import { IngredientCard } from "@/components/common/IngredientCard";
import { Input } from "@/components/inputs/Input";
import { Textarea } from "@/components/inputs/Textarea";
import { Stepper } from "@/components/inputs/Stepper";
import { Button } from "@/components/buttons/Button";
import { IconButton } from "@/components/buttons/IconButton";
import { Loader } from "@/components/layout/Loader";
import ErrorState from "@/components/common/ErrorState/ErrorState";

import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { normalizeApiError } from "@/lib/api";
import { ingredientsQueryOptions } from "@/services/ingredientsService";
import { categoriesQueryOptions } from "@/services/filtersService";
import { areasQueryOptions } from "@/services/areasService";
import { createRecipe, updateRecipe } from "@/services/recipeService";
import { useAuthStore } from "@/store";
import type { RecipeDetails } from "@/types/recipe";

import {
  addRecipeValidationSchema,
  ingredientValidationSchema,
} from "./validationSchema";

import {
  initialValues,
  loadRecipeDraft,
  saveRecipeDraft,
  clearRecipeDraft,
  type AddRecipeFormValues,
} from "./recipeDraft";

import {
  buildRecipeUpdateFormData,
  recipeToFormValues,
} from "./recipeEditValues";

import css from "./AddRecipeForm.module.css";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function RecipeDraftAutosave({ disabled }: { disabled: boolean }) {
  const { values } = useFormikContext<AddRecipeFormValues>();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (
      !disabled &&
      isAuthenticated &&
      useAuthStore.getState().isAuthenticated
    ) {
      saveRecipeDraft(values);
    }
  }, [values, disabled, isAuthenticated]);

  return null;
}

function buildRecipeFormData(values: AddRecipeFormValues): FormData {
  const formData = new FormData();

  formData.append("title", values.title.trim());
  formData.append("categoryId", values.category);
  formData.append("time", String(values.time));
  formData.append("instructions", values.preparation.trim());

  if (values.description.trim()) {
    formData.append("description", values.description.trim());
  }

  if (values.area) {
    formData.append("areaId", values.area);
  }

  formData.append(
    "ingredients",
    JSON.stringify(
      values.ingredients.map((ingredient) => ({
        id: ingredient.id,
        ...(ingredient.quantity.trim() && {
          measure: ingredient.quantity.trim(),
        }),
      })),
    ),
  );

  if (values.photo) {
    formData.append("thumb", values.photo);
  }

  return formData;
}

type AddRecipeFormProps = {
  // Edit mode: the form is prefilled with the recipe and saves only changes.
  recipe?: RecipeDetails;
};

export default function AddRecipeForm({ recipe }: AddRecipeFormProps) {
  const isMounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  if (!isMounted) {
    return null;
  }

  return <AddRecipeFormContent recipe={recipe} />;
}

function AddRecipeFormContent({ recipe }: AddRecipeFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [editInitialValues] = useState(() =>
    recipe ? recipeToFormValues(recipe) : null,
  );

  const createRecipeMutation = useMutation({
    mutationFn: createRecipe,
    retry: false,
    onSuccess: (recipe) => {
      clearRecipeDraft();
      router.push(`/recipe/${recipe.id}`);
    },
    onError: (error) => {
      const apiError = normalizeApiError(error);
      toast.error(apiError.message);
    },
  });

  const updateRecipeMutation = useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      updateRecipe(id, formData),
    retry: false,
    onSuccess: (updatedRecipe) => {
      queryClient.setQueryData(["recipe", updatedRecipe.id], updatedRecipe);
      void queryClient.invalidateQueries({ queryKey: ["recipes"] });
      toast.success("Recipe updated");
      router.push(`/user/${updatedRecipe.owner.id}/recipes`);
    },
    onError: (error) => {
      const apiError = normalizeApiError(error);
      toast.error(apiError.message);
    },
  });

  const mutation = recipe ? updateRecipeMutation : createRecipeMutation;

  const {
    data: categories = [],
    isPending: isCategoriesPending,
    isError: isCategoriesError,
    isFetching: isCategoriesFetching,
    refetch: refetchCategories,
  } = useQuery(categoriesQueryOptions);

  const {
    data: areas = [],
    isPending: isAreasPending,
    isError: isAreasError,
  } = useQuery(areasQueryOptions);

  const {
    data: ingredients = [],
    isPending: isIngredientsPending,
    isError: isIngredientsError,
    isFetching: isIngredientsFetching,
    refetch: refetchIngredients,
  } = useQuery(ingredientsQueryOptions);

  if (isCategoriesPending || isAreasPending || isIngredientsPending) {
    return <Loader position="section" label="Loading recipe form options" />;
  }

  // Category and ingredients are required: without them the recipe cannot be saved.
  // Area is optional, so its failure only disables the dropdown below.
  if (isCategoriesError || isIngredientsError) {
    return (
      <ErrorState
        message={
          isCategoriesError
            ? ERROR_MESSAGES.CATEGORIES_LOAD_FAILED
            : ERROR_MESSAGES.INGREDIENTS_LOAD_FAILED
        }
        onRetry={() => {
          if (isCategoriesError) void refetchCategories();
          if (isIngredientsError) void refetchIngredients();
        }}
        isRetrying={isCategoriesFetching || isIngredientsFetching}
      />
    );
  }

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  const areaOptions = [
    { value: "", label: "Area" },
    ...areas.map((area) => ({
      value: area.id,
      label: area.name,
    })),
  ];

  const ingredientOptions = ingredients.map((ingredient) => ({
    value: ingredient.id,
    label: ingredient.name,
    image: ingredient.img,
  }));

  return (
    <Formik
      initialValues={editInitialValues ?? loadRecipeDraft()}
      validationSchema={addRecipeValidationSchema}
      onSubmit={async (values) => {
        if (mutation.isPending || mutation.isSuccess) {
          return;
        }

        if (recipe && editInitialValues) {
          const formData = buildRecipeUpdateFormData(values, editInitialValues);

          if (!formData) {
            toast("No changes to save");
            return;
          }

          try {
            await updateRecipeMutation.mutateAsync({
              id: recipe.id,
              formData,
            });
          } catch {
            // The error is handled by the mutation's onError callback.
          }

          return;
        }

        const formData = buildRecipeFormData(values);

        try {
          await createRecipeMutation.mutateAsync(formData);
        } catch {
          // The error is handled by the mutation's onError callback.
        }
      }}
    >
      {({
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched,
        setFieldError,
        setValues,
        resetForm,
        isSubmitting,
      }) => {
        const isFormDisabled =
          isSubmitting || mutation.isPending || mutation.isSuccess;

        // Exclude already added ingredients from the dropdown.
        const availableIngredients = ingredientOptions.filter(
          (option) =>
            !values.ingredients.some(
              (ingredient) => ingredient.id === option.value,
            ),
        );

        const handleAddIngredient = () => {
          setFieldError("ingredient", undefined);
          setFieldError("quantity", undefined);

          setFieldTouched("ingredient", true, false);
          setFieldTouched("quantity", true, false);

          try {
            ingredientValidationSchema.validateSync(
              {
                ingredient: values.ingredient,
                quantity: values.quantity,
              },
              { abortEarly: false },
            );
          } catch (error) {
            if (error instanceof ValidationError) {
              error.inner.forEach((issue) => {
                if (issue.path) {
                  setFieldError(issue.path, issue.message);
                }
              });

              return;
            }

            throw error;
          }

          if (values.ingredients.length >= 30) {
            setFieldTouched("ingredients", true, false);
            setFieldError("ingredients", "At most 30 ingredients are allowed");

            return;
          }

          const selectedIngredient = availableIngredients.find(
            (option) => option.value === values.ingredient,
          );

          if (!selectedIngredient) {
            setFieldError("ingredient", "Select a valid ingredient");

            return;
          }

          setValues({
            ...values,
            ingredients: [
              ...values.ingredients,
              {
                id: selectedIngredient.value,
                name: selectedIngredient.label,
                quantity: values.quantity.trim(),
                image: selectedIngredient.image,
              },
            ],
            ingredient: "",
            quantity: "",
          });

          setFieldTouched("ingredient", false, false);
          setFieldTouched("quantity", false, false);
        };

        const handleRemoveIngredient = (id: string) => {
          setFieldTouched("ingredients", true, false);

          setFieldValue(
            "ingredients",
            values.ingredients.filter((ingredient) => ingredient.id !== id),
          );
        };

        const handleReset = () => {
          if (recipe) {
            resetForm();
            return;
          }

          clearRecipeDraft();
          resetForm({ values: initialValues });
        };

        return (
          <Form className={css.form} noValidate aria-busy={isFormDisabled}>
            {!recipe && (
              <RecipeDraftAutosave disabled={createRecipeMutation.isSuccess} />
            )}

            <div className={css.photoColumn}>
              <PhotoUpload
                value={values.photo}
                currentPhoto={values.currentPhoto}
                onChange={(file) => {
                  setFieldTouched("photo", true, false);
                  setFieldValue("photo", file);

                  if (!file && values.currentPhoto) {
                    setFieldValue("currentPhoto", null);
                  }
                }}
                error={touched.photo ? errors.photo : undefined}
                disabled={isFormDisabled}
              />
            </div>

            <div className={css.fieldsColumn}>
              <div className={css.formContent}>
                <div className={css.nameGroup}>
                  <Field
                    as={Input}
                    variant="title"
                    name="title"
                    placeholder="The name of the recipe"
                    aria-label="Recipe name"
                    maxLength={100}
                    showCounter={false}
                    error={touched.title ? errors.title : undefined}
                    disabled={isFormDisabled}
                  />

                  <Field
                    as={Textarea}
                    name="description"
                    placeholder="Enter a description of the dish"
                    aria-label="Recipe description"
                    maxLength={200}
                    rows={1}
                    error={touched.description ? errors.description : undefined}
                    disabled={isFormDisabled}
                  />
                </div>

                <div className={css.recipeDetails}>
                  <div className={css.categoryTimeGroup}>
                    <div className={css.categoryField}>
                      <label
                        htmlFor="recipe-category"
                        className={css.fieldLabel}
                      >
                        Category
                      </label>

                      <Dropdown
                        id="recipe-category"
                        name="category"
                        options={categoryOptions}
                        value={values.category}
                        onChange={(value) => setFieldValue("category", value)}
                        onBlur={() => setFieldTouched("category", true)}
                        error={touched.category ? errors.category : undefined}
                        placeholder={
                          isCategoriesPending
                            ? "Loading categories..."
                            : "Select a category"
                        }
                        className={css.recipeDropdown}
                        disabled={isFormDisabled || isCategoriesPending}
                      />
                    </div>

                    <Stepper
                      name="time"
                      label="Cooking time"
                      value={values.time}
                      onChange={(value) => {
                        setFieldTouched("time", true, false);
                        setFieldValue("time", value);
                      }}
                      min={1}
                      max={600}
                      step={1}
                      unit="min"
                      className={css.cookingTime}
                      error={touched.time ? errors.time : undefined}
                      disabled={isFormDisabled}
                    />
                  </div>

                  <div className={css.areaField}>
                    <label htmlFor="recipe-area" className={css.fieldLabel}>
                      Area
                    </label>

                    <Dropdown
                      id="recipe-area"
                      name="area"
                      options={areaOptions}
                      value={values.area}
                      onChange={(value) => setFieldValue("area", value)}
                      onBlur={() => setFieldTouched("area", true)}
                      error={touched.area ? errors.area : undefined}
                      placeholder={
                        isAreasPending
                          ? "Loading areas..."
                          : isAreasError
                            ? "Failed to load areas"
                            : "Area"
                      }
                      disabled={
                        isFormDisabled || isAreasPending || isAreasError
                      }
                    />
                  </div>

                  <div className={css.ingredientsSection}>
                    <div className={css.ingredientsFields}>
                      <div className={css.ingredientField}>
                        <label
                          htmlFor="recipe-ingredient"
                          className={css.fieldLabel}
                        >
                          Ingredients
                        </label>

                        <Dropdown
                          id="recipe-ingredient"
                          name="ingredient"
                          options={availableIngredients}
                          value={values.ingredient}
                          onChange={(value) => {
                            setFieldValue("ingredient", value);
                            setFieldError("ingredient", undefined);
                          }}
                          error={
                            touched.ingredient ? errors.ingredient : undefined
                          }
                          placeholder={
                            isIngredientsPending
                              ? "Loading ingredients..."
                              : "Add the ingredient"
                          }
                          className={css.recipeDropdown}
                          disabled={isFormDisabled || isIngredientsPending}
                        />
                      </div>

                      <Field
                        as={Input}
                        variant="underline"
                        name="quantity"
                        placeholder="Enter quantity"
                        aria-label="Ingredient quantity"
                        wrapperClassName={css.quantityField}
                        maxLength={50}
                        showCounter={false}
                        error={touched.quantity ? errors.quantity : undefined}
                        disabled={isFormDisabled}
                      />
                    </div>

                    <Button
                      type="button"
                      variant="secondary"
                      className={css.addIngredientButton}
                      disabled={isFormDisabled || isIngredientsPending}
                      onClick={handleAddIngredient}
                    >
                      <span className={css.addIngredientContent}>
                        Add ingredient
                        <svg
                          className={css.addIngredientIcon}
                          aria-hidden="true"
                        >
                          <use href="/assets/sprite.svg#icon-plus-24" />
                        </svg>
                      </span>
                    </Button>

                    {values.ingredients.length > 0 && (
                      <ul className={css.ingredientsList}>
                        {values.ingredients.map((ingredient, index) => {
                          const ingredientError = Array.isArray(
                            errors.ingredients,
                          )
                            ? errors.ingredients[index]
                            : undefined;

                          const errorMessage =
                            typeof ingredientError === "string"
                              ? ingredientError
                              : ingredientError?.quantity ||
                                ingredientError?.id;

                          return (
                            <li
                              key={ingredient.id}
                              className={css.ingredientItem}
                            >
                              <IngredientCard
                                name={ingredient.name}
                                quantity={ingredient.quantity}
                                image={ingredient.image}
                                onRemove={
                                  isFormDisabled
                                    ? undefined
                                    : () =>
                                        handleRemoveIngredient(ingredient.id)
                                }
                              />

                              {touched.ingredients && errorMessage && (
                                <p className={css.errorText} role="alert">
                                  {errorMessage}
                                </p>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {touched.ingredients &&
                      typeof errors.ingredients === "string" && (
                        <p className={css.errorText} role="alert">
                          {errors.ingredients}
                        </p>
                      )}
                  </div>
                </div>
              </div>

              <div className={css.preparationSection}>
                <Field
                  as={Textarea}
                  name="preparation"
                  label="Recipe preparation"
                  placeholder="Enter recipe"
                  maxLength={1000}
                  rows={1}
                  autoResize
                  wrapperClassName={css.preparationField}
                  error={touched.preparation ? errors.preparation : undefined}
                  disabled={isFormDisabled}
                />

                <div className={css.formActions}>
                  <IconButton
                    type="button"
                    icon="icon-trash-18"
                    aria-label={recipe ? "Reset changes" : "Clear recipe form"}
                    title={
                      recipe
                        ? "Reset the form to the saved recipe data"
                        : undefined
                    }
                    variant="primary"
                    className={css.resetButton}
                    iconWidth={20}
                    iconHeight={20}
                    disabled={isFormDisabled}
                    onClick={handleReset}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    className={css.publishButton}
                    disabled={isFormDisabled}
                    isLoading={mutation.isPending}
                  >
                    {recipe
                      ? isFormDisabled
                        ? "Saving..."
                        : "Save"
                      : isFormDisabled
                        ? "Publishing..."
                        : "Publish"}
                  </Button>
                </div>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
