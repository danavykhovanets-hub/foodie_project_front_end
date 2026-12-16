import { notFound } from "next/navigation";

import RecipeImage from "@/components/common/RecipeImage";
import { IMAGE_SIZES } from "@/utils/images/imageSizes";

import css from "./page.module.css";

const SEED_THUMB =
  "https://ftp.goit.study/img/so-yummy/preview/Battenberg%20Cake.jpg";
// Every Cloudinary account ships the "sample" asset; pass ?publicId=foodies/recipes/<id> to check a real one.
const DEFAULT_PUBLIC_ID = "sample";

type ImagesSandboxPageProps = {
  searchParams: Promise<{ publicId?: string }>;
};

// Block access to the images sandbox in production
export default async function ImagesSandboxPage({
  searchParams,
}: ImagesSandboxPageProps) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const { publicId = DEFAULT_PUBLIC_ID } = await searchParams;

  const cases = [
    { title: "Cloudinary", thumb: null, thumbPublicId: publicId },
    { title: "Seed (original)", thumb: SEED_THUMB, thumbPublicId: null },
    { title: "No photo (placeholder)", thumb: null, thumbPublicId: null },
  ];

  return (
    <main className="container">
      <h1 className={css.title}>Recipe page slot (preload)</h1>
      <div className={css.pageSlot}>
        <RecipeImage
          thumb={null}
          thumbPublicId={publicId}
          alt="Cloudinary recipe photo"
          sizes={IMAGE_SIZES.recipePage}
          preload
          fill
        />
      </div>

      <h2 className={css.title}>Card slot</h2>
      <ul className={css.grid}>
        {cases.map(({ title, thumb, thumbPublicId }) => (
          <li key={title}>
            <p>{title}</p>
            <div className={css.cardSlot}>
              <RecipeImage
                thumb={thumb}
                thumbPublicId={thumbPublicId}
                alt={title}
                sizes={IMAGE_SIZES.recipeCard}
                fill
              />
            </div>
          </li>
        ))}
      </ul>

      <h2 className={css.title}>Fixed size (width / height)</h2>
      <RecipeImage
        thumb={null}
        thumbPublicId={null}
        alt="Placeholder, fixed size"
        sizes="200px"
        width={200}
        height={160}
      />
    </main>
  );
}
