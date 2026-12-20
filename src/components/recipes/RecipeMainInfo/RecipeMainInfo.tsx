"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { useAuthStore, useModalStore } from "@/store";
import type { RecipeDetails } from "@/types/recipe";
import css from "./RecipeMainInfo.module.css";

export default function RecipeMainInfo({ recipe }: { recipe: RecipeDetails }) {
  const { title, category, time, description, owner } = recipe;
  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const openModal = useModalStore((state) => state.openModal);

  const author = (
    <>
      <Image
        className={css.avatar}
        onError={() => setFailedAvatar(owner.avatar)}
        src={
          owner.avatar && owner.avatar !== failedAvatar
            ? owner.avatar
            : "/assets/placeholders/avatar/placeholder-avatar-tab-desk.webp"
        }
        alt=""
        width={50}
        height={50}
        unoptimized
      />
      <span className={css.authorText}>
        <span className={css.createdBy}>Created by:</span>
        <span className={css.authorName}>{owner.name}</span>
      </span>
    </>
  );

  return (
    <div className={css.info}>
      <h1 className={css.title}>{title}</h1>
      <ul className={css.chips}>
        <li className={css.chip}>{category.name}</li>
        {time !== null && <li className={css.chip}>{time} min</li>}
      </ul>
      {description && <p className={css.description}>{description}</p>}
      {isAuthLoading ? (
        <span className={css.author}>{author}</span>
      ) : isAuthenticated ? (
        <Link href={`/user/${owner.id}`} className={css.author}>
          {author}
        </Link>
      ) : (
        <button
          type="button"
          className={css.author}
          onClick={() => openModal("signIn")}
        >
          {author}
        </button>
      )}
    </div>
  );
}
