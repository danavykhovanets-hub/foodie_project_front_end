import { Button } from "@/components/buttons/Button";

import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <h1>Improve Your Culinary Talents</h1>
      <p>
        Amazing recipes for beginners in the world of cooking, enveloping you in
        the aromas and tastes of various cuisines.
      </p>
      <Button variant="secondary">Add recipe</Button>
    </section>
  );
}
