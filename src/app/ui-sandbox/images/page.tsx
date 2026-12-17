import { notFound } from "next/navigation";

import ContentImage from "@/components/common/ContentImage";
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
    { title: "Cloudinary", src: null, publicId },
    { title: "Seed (original)", src: SEED_THUMB, publicId: null },
    { title: "No photo (placeholder)", src: null, publicId: null },
  ];

  return (
    <main className="container">
      <h1 className={css.title}>Recipe page slot (preload)</h1>
      <div className={css.pageSlot}>
        <ContentImage
          src={null}
          publicId={publicId}
          placeholder="recipe"
          alt="Cloudinary recipe photo"
          sizes={IMAGE_SIZES.recipePage}
          preload
          fill
        />
      </div>

      <h2 className={css.title}>Card slot</h2>
      <ul className={css.grid}>
        {cases.map(({ title, src, publicId }) => (
          <li key={title}>
            <p>{title}</p>
            <div className={css.cardSlot}>
              <ContentImage
                src={src}
                publicId={publicId}
                placeholder="recipe"
                alt={title}
                sizes={IMAGE_SIZES.recipeCard}
                fill
              />
            </div>
          </li>
        ))}
      </ul>

      <h2 className={css.title}>Fixed size (width / height)</h2>
      <ContentImage
        src={null}
        publicId={null}
        placeholder="recipe"
        alt="Placeholder, fixed size"
        sizes="200px"
        width={200}
        height={160}
      />
    </main>
  );
}
