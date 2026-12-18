"use client";

import { Formik, Form, Field } from "formik";
import { useQuery } from "@tanstack/react-query";
import { ValidationError } from "yup";

import PhotoUpload from "@/components/common/PhotoUpload";
import Dropdown from "@/components/common/Dropdown/Dropdown";
import { IngredientCard } from "@/components/common/IngredientCard";
import { Input } from "@/components/inputs/Input";
import { Textarea } from "@/components/inputs/Textarea";
import { Stepper } from "@/components/inputs/Stepper";
import { Button } from "@/components/buttons/Button";
import { IconButton } from "@/components/buttons/IconButton";

import { ingredientsQueryOptions } from "@/services/ingredientsService";
import { categoriesQueryOptions } from "@/services/filtersService";
import { areasQueryOptions } from "@/services/areasService";

import {
  addRecipeValidationSchema,
  ingredientValidationSchema,
} from "./validationSchema";

import css from "./AddRecipeForm.module.css";

type AddedIngredient = {
  id: string;
  name: string;
  quantity: string;
  image?: string | null;
};

type AddRecipeFormValues = {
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
};

const initialValues: AddRecipeFormValues = {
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

export default function AddRecipeForm() {
  const {
    data: categories = [],
    isPending: isCategoriesPending,
    isError: isCategoriesError,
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
  } = useQuery(ingredientsQueryOptions);

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  const areaOptions = areas.map((area) => ({
    value: area.id,
    label: area.name,
  }));

  const ingredientOptions = ingredients.map((ingredient) => ({
    value: ingredient.id,
    label: ingredient.name,
    image: ingredient.img,
  }));

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={addRecipeValidationSchema}
      onSubmit={(_values, { setSubmitting }) => {
        // TODO: Submit recipe data to the backend.
        setSubmitting(false);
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

        return (
          <Form className={css.form} noValidate>
            <div className={css.photoColumn}>
              <PhotoUpload
                value={values.photo}
                onChange={(file) => {
                  setFieldTouched("photo", true, false);
                  setFieldValue("photo", file);
                }}
                error={touched.photo ? errors.photo : undefined}
                disabled={isSubmitting}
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
                    disabled={isSubmitting}
                  />

                  <Field
                    as={Textarea}
                    name="description"
                    placeholder="Enter a description of the dish"
                    aria-label="Recipe description"
                    maxLength={200}
                    rows={1}
                    error={touched.description ? errors.description : undefined}
                    disabled={isSubmitting}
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
                            : isCategoriesError
                              ? "Failed to load categories"
                              : "Select a category"
                        }
                        className={css.recipeDropdown}
                        disabled={
                          isSubmitting ||
                          isCategoriesPending ||
                          isCategoriesError
                        }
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
                      step={10}
                      unit="min"
                      className={css.cookingTime}
                      error={touched.time ? errors.time : undefined}
                      disabled={isSubmitting}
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
                      disabled={isSubmitting || isAreasPending || isAreasError}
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
                              : isIngredientsError
                                ? "Failed to load ingredients"
                                : "Add the ingredient"
                          }
                          className={css.recipeDropdown}
                          disabled={
                            isSubmitting ||
                            isIngredientsPending ||
                            isIngredientsError
                          }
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
                        disabled={isSubmitting}
                      />
                    </div>

                    <Button
                      type="button"
                      variant="secondary"
                      className={css.addIngredientButton}
                      disabled={
                        isSubmitting ||
                        isIngredientsPending ||
                        isIngredientsError
                      }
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
                        {values.ingredients.map((ingredient) => (
                          <li
                            key={ingredient.id}
                            className={css.ingredientItem}
                          >
                            <IngredientCard
                              name={ingredient.name}
                              quantity={ingredient.quantity}
                              image={ingredient.image}
                              onRemove={
                                isSubmitting
                                  ? undefined
                                  : () => handleRemoveIngredient(ingredient.id)
                              }
                            />
                          </li>
                        ))}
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
                  disabled={isSubmitting}
                />

                <div className={css.formActions}>
                  <IconButton
                    type="button"
                    icon="icon-trash-18"
                    aria-label="Clear recipe form"
                    variant="primary"
                    className={css.resetButton}
                    iconWidth={20}
                    iconHeight={20}
                    disabled={isSubmitting}
                    onClick={() => resetForm()}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    className={css.publishButton}
                    disabled={isSubmitting}
                  >
                    Publish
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
