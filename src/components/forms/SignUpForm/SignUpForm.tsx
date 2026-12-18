"use client";

import { Formik, Form } from "formik";

import { Input } from "@/components/inputs/Input";
import { Button } from "@/components/buttons/Button";

import { signUpSchema } from "@/schemas/authSchemas";

import type { SignUpFormValues } from "@/types/auth";

import css from "./SignUpForm.module.css";

interface SignUpFormProps {
  onSubmit: (values: SignUpFormValues) => Promise<void>;
  isPending: boolean;
}

const initialValues: SignUpFormValues = {
  name: "",
  email: "",
  password: "",
};

export const SignUpForm = ({ onSubmit, isPending }: SignUpFormProps) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={signUpSchema}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, isValid, handleChange, handleBlur }) => (
        <Form className={css.form}>
          <Input
            variant="outlined"
            name="name"
            placeholder="Name*"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.name ? errors.name : undefined}
            disabled={isPending}
          />

          <Input
            variant="outlined"
            type="email"
            name="email"
            placeholder="Email*"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email ? errors.email : undefined}
            disabled={isPending}
          />

          <Input
            variant="outlined"
            type="password"
            name="password"
            placeholder="Password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.password ? errors.password : undefined}
            disabled={isPending}
          />

          <Button
            type="submit"
            className={css.button}
            disabled={
              isPending ||
              !values.name.trim() ||
              !values.email.trim() ||
              !values.password ||
              !isValid
            }
            isLoading={isPending}
          >
            {isPending ? "Creating your account..." : "Create"}
          </Button>
        </Form>
      )}
    </Formik>
  );
};
