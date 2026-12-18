"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useMedia } from "react-use";

import EmptyState from "@/components/common/EmptyState/EmptyState";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import { MainTitle } from "@/components/common/MainTitle";
import Pagination from "@/components/common/Pagination/Pagination";
import { Subtitle } from "@/components/common/Subtitle";
import RecipeFilters, {
  type RecipeFilterKey,
} from "@/components/recipes/RecipeFilters/RecipeFilters";
import RecipeList from "@/components/recipes/RecipeList/RecipeList";
import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { useHashScroll } from "@/hooks/useHashScroll";
import { normalizeApiError } from "@/lib/api";
import { categoriesQueryOptions } from "@/services/filtersService";
import { getRecipes } from "@/services/recipeService";

import type { RecipesQuery } from "@/types/recipe";

import css from "./Recipes.module.css";

const ALL_CATEGORIES = "all";
// Backend RECIPES_MAX_PAGE: a larger page is rejected with 400.
const MAX_PAGE = 10000;

const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 && page <= MAX_PAGE ? page : 1;
};

const toPageParam = (page: number) => (page > 1 ? String(page) : null);

const buildUrl = (
  pathname: string,
  searchParams: URLSearchParams,
  changes: Record<string, string | null>,
) => {
  const params = new URLSearchParams(searchParams);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const search = params.toString();
  return search ? `${pathname}?${search}` : pathname;
};

type RecipesProps = {
  category: string;
};

export default function Recipes({ category }: RecipesProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sectionRef = useRef<HTMLElement>(null);

  const isAll = category === ALL_CATEGORIES;
  const ingredientId = searchParams.get("ingredientId") ?? "";
  const areaId = searchParams.get("areaId") ?? "";
  const page = parsePage(searchParams.get("page"));
  const limit = useMedia("(min-width: 768px)") ? 12 : 8;

  const categories = useQuery(categoriesQueryOptions);
  const currentCategory = isAll
    ? undefined
    : categories.data?.find(({ id }) => id === category);
  const isUnknownCategory = !isAll && categories.isSuccess && !currentCategory;

  const query: RecipesQuery = {
    categoryId: isAll ? undefined : category,
    ingredientId: ingredientId || undefined,
    areaId: areaId || undefined,
    page,
    limit,
  };

  const recipes = useQuery({
    queryKey: ["recipes", "list", query],
    queryFn: ({ signal }) => getRecipes(query, signal),
    placeholderData: keepPreviousData,
    // Wait for the categories so a broken id is caught before the backend
    // answers it with a toast-worthy 400 "Validation failed".
    enabled: isAll || categories.isError || Boolean(currentCategory),
  });

  const recipesError = recipes.error ? normalizeApiError(recipes.error) : null;
  const isCategoryRejected =
    recipesError?.status === 400 &&
    recipesError.message === "Category not found";
  const isCategoryNotFound = isUnknownCategory || isCategoryRejected;
  const totalPages = recipes.data?.pagination.totalPages ?? 0;

  useHashScroll("recipes", !recipes.isPending || isCategoryNotFound);

  useEffect(() => {
    if (categories.error) {
      toast.error(normalizeApiError(categories.error).message, {
        id: "categories-load",
      });
    }
  }, [categories.error]);

  useEffect(() => {
    if (recipes.error && !isCategoryRejected) {
      toast.error(normalizeApiError(recipes.error).message, {
        id: "recipes-load",
      });
    }
  }, [recipes.error, isCategoryRejected]);

  useEffect(() => {
    if (!recipes.isPlaceholderData && totalPages > 0 && page > totalPages) {
      router.replace(
        buildUrl(pathname, searchParams, { page: toPageParam(totalPages) }),
        { scroll: false },
      );
    }
  }, [
    recipes.isPlaceholderData,
    totalPages,
    page,
    router,
    pathname,
    searchParams,
  ]);

  const handleFilterChange = (key: RecipeFilterKey, value: string) => {
    router.replace(
      buildUrl(pathname, searchParams, { [key]: value || null, page: null }),
      { scroll: false },
    );
  };

  const handlePageChange = (target: number) => {
    router.push(
      buildUrl(pathname, searchParams, { page: toPageParam(target) }),
      { scroll: false },
    );
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const title = isAll ? "All categories" : currentCategory?.name;

  const renderResults = () => {
    if (recipes.isPending) {
      // TODO(Loader): replace with the shared Loader component.
      return <p role="status">Loading…</p>;
    }

    if (!recipes.data) {
      return (
        <ErrorState
          message={ERROR_MESSAGES.RECIPES_LOAD_FAILED}
          onRetry={() => void recipes.refetch()}
          isRetrying={recipes.isFetching}
        />
      );
    }

    if (recipes.data.pagination.total === 0) {
      return <EmptyState message={ERROR_MESSAGES.RECIPES_EMPTY} />;
    }

    return (
      <>
        <RecipeList recipes={recipes.data.data} />
        <Pagination
          className={css.pagination}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </>
    );
  };

  return (
    <section id="recipes" ref={sectionRef} className={css.section}>
      <div className={css.header}>
        <Link href="/#categories" className={css.back}>
          <svg className={css.backIcon} aria-hidden="true">
            <use href="/assets/sprite.svg#icon-arrow-left" />
          </svg>
          Back
        </Link>
        {title && <MainTitle>{title}</MainTitle>}
        {currentCategory && (
          <Subtitle className={css.subtitle}>
            {currentCategory.description}
          </Subtitle>
        )}
      </div>

      {isCategoryNotFound ? (
        <EmptyState message={ERROR_MESSAGES.CATEGORY_NOT_FOUND} />
      ) : (
        <div className={css.content}>
          <RecipeFilters
            ingredientId={ingredientId}
            areaId={areaId}
            onChange={handleFilterChange}
          />
          <div
            className={css.results}
            aria-busy={recipes.isPlaceholderData || undefined}
          >
            {renderResults()}
          </div>
        </div>
      )}
    </section>
  );
}
