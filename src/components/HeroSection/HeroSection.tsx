"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/buttons/Button";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";

import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const openModal = useModalStore((state) => state.openModal);

  const handleAddRecipe = () => {
    if (isLoading) return;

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
        disabled={isLoading}
        onClick={handleAddRecipe}
      >
        Add recipe
      </Button>

      <div className={styles.images} aria-hidden="true">
        <picture className={styles.smallPicture}>
          <source
            media="(min-width: 768px)"
            srcSet="/assets/hero/hero-dish-sm-tab-desk.webp 1x, /assets/hero/hero-dish-sm-tab-desk@2x.webp 2x"
          />

          <img
            src="/assets/hero/hero-dish-sm-mob.webp"
            srcSet="/assets/hero/hero-dish-sm-mob.webp 1x, /assets/hero/hero-dish-sm-mob@2x.webp 2x"
            alt=""
            width={77}
            height={70}
            className={styles.smallImage}
          />
        </picture>

        <picture className={styles.largePicture}>
          <source
            media="(min-width: 768px)"
            srcSet="/assets/hero/hero-dish-lg-tab-desk.webp 1x, /assets/hero/hero-dish-lg-tab-desk@2x.webp 2x"
          />

          <img
            src="/assets/hero/hero-dish-lg-mob.webp"
            srcSet="/assets/hero/hero-dish-lg-mob.webp 1x, /assets/hero/hero-dish-lg-mob@2x.webp 2x"
            alt=""
            width={190}
            height={172}
            className={styles.largeImage}
          />
        </picture>
      </div>
    </section>
  );
}
