"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/buttons/Button";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";

import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const openModal = useModalStore((state) => state.openModal);

  const handleAddRecipe = () => {
    if (isAuthenticated) {
      router.push("/recipe/add");
      return;
    }
    openModal("signIn");
  };

  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>Improve Your Culinary Talents</h1>
      <p className={styles.subtitle}>
        Amazing recipes for beginners in the world of cooking, enveloping you in
        the aromas and tastes of various cuisines.
      </p>

      <Button
        variant="secondary"
        className={styles.addButton}
        onClick={handleAddRecipe}
      >
        Add recipe
      </Button>
    </section>
  );
}
