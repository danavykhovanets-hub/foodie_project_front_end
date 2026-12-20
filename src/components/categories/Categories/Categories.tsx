"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import CategoryList from "@/components/categories/CategoryList";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import { Loader } from "@/components/layout/Loader";
import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { useHashScroll } from "@/hooks/useHashScroll";
import { normalizeApiError } from "@/lib/api/errors";
import { categoriesQueryOptions } from "@/services/filtersService";

import css from "./Categories.module.css";

export default function Categories() {
  const { data, isPending, isError, isFetching, error, refetch } = useQuery(
    categoriesQueryOptions,
  );

  useHashScroll("categories", !isPending);

  useEffect(() => {
    if (error) {
      toast.error(normalizeApiError(error).message, { id: "categories-load" });
    }
  }, [error]);

  return (
    <section id="categories" className={css.section}>
      <div className={css.header}>
        <MainTitle>Categories</MainTitle>
        <Subtitle className={css.subtitle}>
          Discover a limitless world of culinary possibilities and enjoy
          exquisite recipes that combine taste, style and the warm atmosphere of
          the kitchen.
        </Subtitle>
      </div>

      {isPending && (
        <Loader
          position="section"
          label="Loading categories"
          className={css.categoriesLoader}
        />
      )}
      {isError && !data && (
        <ErrorState
          message={ERROR_MESSAGES.CATEGORIES_LOAD_FAILED}
          onRetry={refetch}
          isRetrying={isFetching}
        />
      )}
      {data && <CategoryList categories={data} />}
    </section>
  );
}
