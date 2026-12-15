"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/buttons/Button";
import { Modal } from "@/components/modals/Modal";
import { useAuthStore } from "@/store";

import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const handleAddRecipe = () => {
    if (isAuthenticated) {
      router.push("/recipe/add");
      return;
    }
    setIsModalOpen(true);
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

      <Modal isOpen={isModalOpen} closeModalCallback={closeModal}>
        <p>Sign in</p> {/* TODO: SignInModal */}
      </Modal>
    </section>
  );
}
