"use client";

import { Formik, Form } from "formik";

import { Input } from "@/components/inputs/Input";
import { Button } from "@/components/buttons/Button";

import { signInSchema } from "@/schemas/authSchemas";

import type { SignInFormValues } from "@/types/auth";

import css from "./SignInForm.module.css";

interface SignInFormProps {
  onSubmit: (values: SignInFormValues) => Promise<void>;
  isPending: boolean;
}

const initialValues: SignInFormValues = {
  email: "",
  password: "",
};

export const SignInForm = ({ onSubmit, isPending }: SignInFormProps) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={signInSchema}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, isValid, handleChange, handleBlur }) => (
        <Form className={css.form}>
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
              isPending || !values.email.trim() || !values.password || !isValid
            }
            isLoading={isPending}
          >
            {isPending ? "Signing in..." : "Sign in"}
          </Button>
        </Form>
      )}
    </Formik>
  );
};
