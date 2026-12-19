"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { useProfileUsers } from "@/hooks/useProfileUsers";

import UserCard from "@/components/profile/UserCard/UserCard";
import Pagination from "@/components/common/Pagination/Pagination";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import { Loader } from "@/components/layout/Loader";

import type { UserConnectionTab } from "@/types/user";

import css from "./ProfileUserList.module.css";

type ProfileUserListProps = {
  profileId: string;
  tab: UserConnectionTab;
};

export default function ProfileUserList({
  profileId,
  tab,
}: ProfileUserListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const listRef = useRef<HTMLDivElement>(null);

  const requestedPage = Number(searchParams.get("page") ?? 1);

  const page =
    Number.isInteger(requestedPage) &&
    requestedPage >= 1 &&
    requestedPage <= 10000
      ? requestedPage
      : 1;

  const { data, isPending, isFetching, isOwnProfile, refetch } =
    useProfileUsers(profileId, tab, page);

  const totalPages = Math.max(1, data?.pagination.totalPages ?? 1);

  const needsPageCorrection = Boolean(data && page > totalPages);

  useEffect(() => {
    if (needsPageCorrection) {
      router.replace(`${pathname}?page=${totalPages}`, {
        scroll: false,
      });
    }
  }, [needsPageCorrection, pathname, router, totalPages]);

  function handlePageChange(nextPage: number) {
    const params = new URLSearchParams(searchParams.toString());

    if (nextPage === 1) {
      params.delete("page");
    } else {
      params.set("page", String(nextPage));
    }

    const query = params.toString();

    router.push(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });

    listRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  if (tab === "following" && !isOwnProfile) {
    return <EmptyState message="Following list is private." />;
  }

  if (isPending || needsPageCorrection) {
    return <Loader position="section" label={`Loading ${tab}...`} />;
  }

  if (!data) {
    return (
      <ErrorState
        message={`Failed to load ${tab}`}
        onRetry={() => void refetch()}
        isRetrying={isFetching}
      />
    );
  }

  if (data.data.length === 0) {
    return (
      <EmptyState
        className={css.emptyState}
        message={
          tab === "followers"
            ? isOwnProfile
              ? "There are currently no followers on your account. Please engage our visitors with interesting content and draw their attention to your profile."
              : "There are currently no followers on this account."
            : "Your account currently has no subscriptions to other users. Learn more about our users and select those whose content interests you."
        }
      />
    );
  }

  return (
    <div ref={listRef} className={css.container}>
      <ul className={css.list}>
        {data.data.map((user) => (
          <li key={user.id}>
            <UserCard user={user} profileId={profileId} tab={tab} />
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={page}
        totalPages={data.pagination.totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
