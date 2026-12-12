"use client";

import { Toaster } from "react-hot-toast";

// Usage anywhere in client components:
//   import toast from "react-hot-toast";
//   toast.success("Recipe added");
//   toast.error("Something went wrong");
export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      gutter={8}
      toastOptions={{
        duration: 4000,
        style: {
          padding: "12px 16px",
          borderRadius: "15px",
          fontSize: "14px",
          lineHeight: "1.4",
          color: "#050505",
          background: "#ffffff",
          boxShadow: "0 4px 16px rgba(5, 5, 5, 0.12)",
        },
        success: {
          iconTheme: { primary: "#2e7d32", secondary: "#ffffff" },
        },
        error: {
          // Errors stay a bit longer so the user can read them.
          duration: 5000,
          iconTheme: { primary: "#d32f2f", secondary: "#ffffff" },
        },
      }}
    />
  );
}