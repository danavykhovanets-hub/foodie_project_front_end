"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Dropdown from "@/components/common/Dropdown";
import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { areasQueryOptions, type Area } from "@/services/areasService";
import { ingredientsQueryOptions } from "@/services/ingredientsService";

import css from "./RecipeFilters.module.css";

export type RecipeFilterKey = "ingredientId" | "areaId";

type RecipeFiltersProps = {
  ingredientId: string;
  areaId: string;
  onChange: (key: RecipeFilterKey, value: string) => void;
};

const sortByName = (areas: Area[]) =>
  [...areas].sort((a, b) => a.name.localeCompare(b.name));

const toOption = ({ id, name }: { id: string; name: string }) => ({
  value: id,
  label: name,
});

export default function RecipeFilters({
  ingredientId,
  areaId,
  onChange,
}: RecipeFiltersProps) {
  const ingredients = useQuery(ingredientsQueryOptions);
  const areas = useQuery({ ...areasQueryOptions, select: sortByName });

  useEffect(() => {
    if (ingredients.isError) {
      toast.error(ERROR_MESSAGES.INGREDIENTS_LOAD_FAILED, {
        id: "ingredients-load",
      });
    }
  }, [ingredients.isError]);

  useEffect(() => {
    if (areas.isError) {
      toast.error(ERROR_MESSAGES.AREAS_LOAD_FAILED, { id: "areas-load" });
    }
  }, [areas.isError]);

  return (
    <div className={css.filters}>
      <Dropdown
        className={css.dropdown}
        options={[
          { value: "", label: "All ingredients" },
          ...(ingredients.data ?? []).map(toOption),
        ]}
        value={ingredientId || null}
        onChange={(value) => onChange("ingredientId", value)}
        placeholder={
          ingredients.isPending ? "Loading ingredients..." : "Ingredients"
        }
        disabled={ingredients.isPending}
        aria-label="Filter by ingredient"
      />
      <Dropdown
        className={css.dropdown}
        options={[
          { value: "", label: "All areas" },
          ...(areas.data ?? []).map(toOption),
        ]}
        value={areaId || null}
        onChange={(value) => onChange("areaId", value)}
        placeholder={areas.isPending ? "Loading areas..." : "Area"}
        disabled={areas.isPending}
        aria-label="Filter by area"
      />
    </div>
  );
}
