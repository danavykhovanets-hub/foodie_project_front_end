"use client";

import { Formik, Form, Field } from "formik";

import PhotoUpload from "@/components/common/PhotoUpload";

import css from "./AddRecipeForm.module.css";

type AddRecipeFormValues = {
  photo: File | null;
  title: string;
  description: string;
};

const initialValues: AddRecipeFormValues = {
  photo: null,
  title: "",
  description: "",
};

export default function AddRecipeForm() {
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={() => {
        // TODO: Submit recipe data to the backend.
      }}
    >
      {({ values, setFieldValue, isSubmitting }) => (
        <Form className={css.form}>
          <div className={css.photoColumn}>
            <PhotoUpload
              value={values.photo}
              onChange={(file) => setFieldValue("photo", file)}
              disabled={isSubmitting}
            />
          </div>

          <div className={css.fieldsColumn}>
            <div className={css.nameGroup}>
              <Field
                type="text"
                name="title"
                placeholder="The name of the recipe"
                aria-label="Recipe name"
                className={css.titleInput}
                disabled={isSubmitting}
              />

              <div className={css.descriptionField}>
                <Field
                  as="textarea"
                  name="description"
                  placeholder="Enter a description of the dish"
                  aria-label="Recipe description"
                  maxLength={200}
                  rows={1}
                  className={css.descriptionInput}
                  disabled={isSubmitting}
                />

                <span className={css.counter}>
                  {values.description.length}/200
                </span>
              </div>
            </div>

            {/* TODO: Add remaining recipe form fields. */}
          </div>
        </Form>
      )}
    </Formik>
  );
}
