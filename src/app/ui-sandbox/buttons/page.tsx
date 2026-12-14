"use client";

import { useState, type SyntheticEvent } from "react";
import { notFound } from "next/navigation";
import { Button } from "@/components/buttons/Button";
import { IconButton } from "@/components/buttons/IconButton";

// Compare button sizes, fonts, and spacing against the design

export default function ButtonsSandboxPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const [clicksCount, setClicksCount] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [iconClicksCount, setIconClicksCount] = useState(0);

  // Click handler for regular buttons
  const handleClick = () => {
    setClicksCount((prev) => prev + 1);
  };

  // Click handler for icon buttons
  const handleIconClick = () => {
    setIconClicksCount((prev) => prev + 1);
  };

  // Toggle handler for the favorite button state
  const handleToggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  // Toggle handler for the follow button state
  const handleToggleFollow = () => {
    setIsFollowing((prev) => !prev);
  };

  // Test form submission
  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("Form submitted");
  };

  // Test form reset
  const handleReset = () => {
    setFormStatus("Form reset");
  };

  return (
    <main
      style={{
        padding: "var(--space-40)",
        display: "grid",
        gap: "var(--space-32)",
      }}
    >
      {/* Basic variants and states */}
      <section style={{ display: "grid", gap: "var(--space-12)" }}>
        <h2>Button component test</h2>
        <p>Clicks count: {clicksCount}</p>
        <div
          style={{
            display: "flex",
            gap: "var(--space-16)",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Button onClick={handleClick}>Primary</Button>
          <Button variant="secondary" onClick={handleClick}>
            Secondary
          </Button>
          <Button disabled onClick={handleClick}>
            Muted
          </Button>
        </div>
      </section>

      {/* Favorite and follow buttons */}
      <section style={{ display: "grid", gap: "var(--space-12)" }}>
        <h3>Favorite and follow buttons (grayBordered / darkGrayBordered)</h3>
        <div
          style={{
            display: "flex",
            gap: "var(--space-16)",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Button
            grayBordered={!isFavorite}
            darkGrayBordered={isFavorite}
            onClick={handleToggleFavorite}
          >
            {isFavorite ? "Remove from favorites" : "Add to favorites"}
          </Button>
          <Button
            grayBordered={!isFollowing}
            darkGrayBordered={isFollowing}
            onClick={handleToggleFollow}
          >
            {isFollowing ? "Unfollow" : "Follow"}
          </Button>
        </div>
      </section>

      {/* Full container width and fixed width */}
      <section style={{ display: "grid", gap: "var(--space-12)" }}>
        <h3>Width (fullWidth and width)</h3>
        <div
          style={{
            width: "400px",
            maxWidth: "100%",
            display: "grid",
            gap: "var(--space-12)",
          }}
        >
          <Button fullWidth onClick={handleClick}>
            Full width primary
          </Button>
          <Button variant="secondary" fullWidth onClick={handleClick}>
            Full width secondary
          </Button>
        </div>
        <div>
          <Button width={220} onClick={handleClick}>
            Width 220px
          </Button>
        </div>
      </section>

      {/* Button types inside a form */}
      <section style={{ display: "grid", gap: "var(--space-12)" }}>
        <h3>Button types in form (submit / reset)</h3>
        <form
          onSubmit={handleSubmit}
          onReset={handleReset}
          style={{
            display: "flex",
            gap: "var(--space-12)",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Button type="submit">Submit</Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </form>
        {formStatus && <p>{formStatus}</p>}
      </section>

      {/* IconButton variants and states */}
      <section style={{ display: "grid", gap: "var(--space-12)" }}>
        <h3>IconButton component test (variants and states)</h3>
        <p>Icon clicks count: {iconClicksCount}</p>
        <div
          style={{
            display: "flex",
            gap: "var(--space-16)",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <IconButton
            icon="icon-arrow-up-right-18"
            aria-label="Open details (primary)"
            variant="primary"
            onClick={handleIconClick}
          />
          <IconButton
            icon="icon-trash-18"
            aria-label="Delete (secondary)"
            variant="secondary"
            onClick={handleIconClick}
          />
          <IconButton
            icon="icon-heart-16"
            aria-label="Add to favorites (muted)"
            variant="muted"
            onClick={handleIconClick}
          />
          <IconButton
            icon="icon-trash-16"
            aria-label="Delete (disabled)"
            variant="secondary"
            disabled
            onClick={handleIconClick}
          />
        </div>
      </section>

      {/* Different sizes, paddings, and icon sizes for IconButton */}
      <section style={{ display: "grid", gap: "var(--space-12)" }}>
        <h3>IconButton sizes, paddings, and icon sizes</h3>
        <div
          style={{
            display: "flex",
            gap: "var(--space-16)",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <IconButton
            icon="icon-arrow-up-right-16"
            aria-label="Button 36px"
            variant="secondary"
            width={36}
            height={36}
            padding={10}
            iconWidth={16}
            iconHeight={16}
            onClick={handleIconClick}
          />
          <IconButton
            icon="icon-heart-16"
            aria-label="Button 40px"
            variant="primary"
            width={40}
            height={40}
            padding={12}
            iconWidth={16}
            iconHeight={16}
            onClick={handleIconClick}
          />
          <IconButton
            icon="icon-trash-18"
            aria-label="Button 48px"
            variant="secondary"
            width={48}
            height={48}
            padding={14}
            iconWidth={20}
            iconHeight={20}
            onClick={handleIconClick}
          />
          <IconButton
            icon="icon-trash-16"
            aria-label="Button 56px with 18px padding"
            variant="primary"
            width={56}
            height={56}
            padding={18}
            iconWidth={20}
            iconHeight={20}
            onClick={handleIconClick}
          />
        </div>
      </section>
    </main>
  );
}
