"use client";

import { useState } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

import EmptyState from "@/components/common/EmptyState/EmptyState";
import ErrorState from "@/components/common/ErrorState/ErrorState";

import { createSimulatedRequest } from "./createSimulatedRequest";

export default function StatesSandboxPage() {
  const [fetchRecipes] = useState(createSimulatedRequest);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["states-sandbox"],
    queryFn: fetchRecipes,
    retry: false,
    gcTime: 0,
  });

  return (
    <main
      className="container"
      style={{ display: "grid", gap: "var(--space-60)" }}
    >
      <h1>States</h1>

      <section>
        <h2>ErrorState: press the button to repeat the request</h2>
        {isPending && <p>Loading...</p>}
        {isError && (
          <ErrorState
            message="Something went wrong"
            description="We could not load the list. Please check your connection and try again."
            onRetry={refetch}
          />
        )}
        {data?.length === 0 && <EmptyState message="No recipes found." />}
      </section>

      <section>
        <h2>EmptyState: message</h2>
        <EmptyState message="Nothing has been added to your recipes list yet. Please browse our recipes and add your favorites for easy access in the future." />
      </section>

      <section>
        <h2>EmptyState: description and illustration</h2>
        <EmptyState
          message="No recipes found"
          description="Try another ingredient or area."
          illustration={
            <Image
              src="/assets/hero/hero-dish-sm-tab-desk@2x.webp"
              alt=""
              width={128}
              height={116}
            />
          }
        />
      </section>
    </main>
  );
}
