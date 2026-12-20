"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useIsMutating } from "@tanstack/react-query";

import RecipePreview from "@/components/profile/RecipePreview/RecipePreview";
import Pagination from "@/components/common/Pagination/Pagination";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import { Loader } from "@/components/layout/Loader";

import {
  useProfileRecipes,
  type ProfileRecipeTab,
} from "@/hooks/useProfileRecipes";

import { REMOVE_PROFILE_RECIPE_KEY } from "@/hooks/useRemoveProfileRecipe";

import { useModalStore } from "@/store";

import css from "./ProfileRecipeList.module.css";

type ProfileRecipeListProps = {
  profileId: string;
  tab: ProfileRecipeTab;
};

export default function ProfileRecipeList({
  profileId,
  tab,
}: ProfileRecipeListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const listRef = useRef<HTMLDivElement>(null);

  const pageParam = Number(searchParams.get("page"));

  const page =
    Number.isInteger(pageParam) && pageParam >= 1 && pageParam <= 10000
      ? pageParam
      : 1;

  const { data, isPending, isFetching, isOwnProfile, refetch } =
    useProfileRecipes(profileId, tab, page);

  const openModal = useModalStore((state) => state.openModal);
  const isRemoving =
    useIsMutating({ mutationKey: REMOVE_PROFILE_RECIPE_KEY }) > 0;

  const totalPages = data?.pagination.totalPages ?? 0;

  useEffect(() => {
    if (data && page > Math.max(1, totalPages)) {
      const target = Math.max(1, totalPages);

      router.replace(target === 1 ? pathname : `${pathname}?page=${target}`, {
        scroll: false,
      });
    }
  }, [data, page, totalPages, pathname, router]);

  function handlePageChange(target: number) {
    router.push(target === 1 ? pathname : `${pathname}?page=${target}`, {
      scroll: false,
    });

    listRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  if (tab === "favorites" && !isOwnProfile) {
    return <EmptyState message="Favorites list is private." />;
  }

  if (isPending) {
    return <Loader position="section" label="Loading recipes" />;
  }

  if (!data) {
    return (
      <ErrorState
        message="Failed to load recipes"
        onRetry={() => void refetch()}
        isRetrying={isFetching}
      />
    );
  }

  if (page > Math.max(1, totalPages)) {
    return <Loader position="section" label="Loading recipes" />;
  }

  if (data.data.length === 0) {
    return (
      <EmptyState
        className={css.emptyState}
        message={
          tab === "favorites"
            ? "Nothing has been added to your favorite recipes list yet. Please browse our recipes and add your favorites for easy access in the future."
            : isOwnProfile
              ? "Nothing has been added to your recipes list yet. Create your own recipes and share them with other users."
              : "This user has not added any recipes yet."
        }
      />
    );
  }

  return (
    <div ref={listRef} className={css.container}>
      <ul className={css.list}>
        {data.data.map((recipe) => (
          <li key={recipe.id}>
            <RecipePreview
              recipe={recipe}
              canEdit={isOwnProfile && tab === "recipes"}
              onRemove={
                isOwnProfile
                  ? () =>
                      openModal({
                        type: "removeRecipe",
                        payload: {
                          recipeId: recipe.id,
                          title: recipe.title,
                          profileId,
                          tab,
                        },
                      })
                  : undefined
              }
              isRemoving={isRemoving}
            />
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
