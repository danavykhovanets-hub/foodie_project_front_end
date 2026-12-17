import Breadcrumbs from "@/components/common/Breadcrumbs/Breadcrumbs";
import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import UserInfo from "@/components/profile/UserInfo/UserInfo";
import TabsList from "@/components/profile/TabsList/TabsList";

import css from "./layout.module.css";

export default async function ProfileLayout({
  children,
  params,
}: LayoutProps<"/user/[id]">) {
  const { id } = await params;

  return (
    <section className={css.profile}>
      <div className={css.heading}>
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Profile" }]}
        />

        <div className={css.titleBlock}>
          <MainTitle>Profile</MainTitle>

          <Subtitle>
            Reveal your culinary art, share your favorite recipe and create
            gastronomic masterpieces with us.
          </Subtitle>
        </div>
      </div>

      <div className={css.profileContent}>
        <div className={css.userInfo}>
          <UserInfo profileId={id} />
        </div>

        <div className={css.tabsContent}>
          <TabsList userId={id} />

          <div className={css.content}>{children}</div>
        </div>
      </div>
    </section>
  );
}
