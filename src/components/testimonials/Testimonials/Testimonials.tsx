"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import ErrorState from "@/components/common/ErrorState/ErrorState";
import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import { Loader } from "@/components/layout/Loader";
import TestimonialsSlider from "@/components/testimonials/TestimonialsSlider";
import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { normalizeApiError } from "@/lib/api/errors";
import { testimonialsQueryOptions } from "@/services/testimonialsService";

import css from "./Testimonials.module.css";

export default function Testimonials() {
  const { data, isPending, isError, isFetching, error, refetch } = useQuery(
    testimonialsQueryOptions,
  );

  useEffect(() => {
    if (error) {
      toast.error(normalizeApiError(error).message, {
        id: "testimonials-load",
      });
    }
  }, [error]);

  // Nothing to show: hide the whole section rather than leave an empty block.
  if (data && data.length === 0) return null;

  return (
    <section className={css.section}>
      <div className={css.header}>
        <Subtitle className={css.subtitle}>What our customer say</Subtitle>
        <MainTitle>Testimonials</MainTitle>
      </div>

      {isPending && (
        <Loader
          position="section"
          label="Loading testimonials"
          className={css.loading}
        />
      )}
      {isError && !data && (
        <ErrorState
          message={ERROR_MESSAGES.TESTIMONIALS_LOAD_FAILED}
          onRetry={refetch}
          isRetrying={isFetching}
        />
      )}
      {data && <TestimonialsSlider testimonials={data} />}
    </section>
  );
}
