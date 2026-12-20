"use client";

import Breadcrumbs from "@/components/common/Breadcrumbs/Breadcrumbs";
import { useAuthStore } from "@/store";

export default function EditRecipeBreadcrumbs() {
  const userId = useAuthStore((state) => state.user?.id);

  return (
    <Breadcrumbs
      items={[
        { label: "Home", href: "/" },
        {
          label: "Profile",
          href: userId ? `/user/${userId}/recipes` : undefined,
        },
        { label: "Edit recipe" },
      ]}
    />
  );
}
