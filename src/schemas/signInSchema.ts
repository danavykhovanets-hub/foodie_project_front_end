import * as Yup from "yup";

export const signInSchema = Yup.object({
  email: Yup.string()
    .trim()
    .lowercase()
    .email("Invalid email address")
    .required("Email is required"),

  password: Yup.string()
    .min(8, "Password must contain at least 8 characters")
    .max(50, "Password must not exceed 50 characters")
    .matches(
      /[^a-zA-Z0-9]/,
      "Password must contain at least one special character",
    )
    .required("Password is required"),
});
