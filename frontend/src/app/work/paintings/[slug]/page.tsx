import {
  Painting,
  getAllContentData,
  getContentData,
} from "@/lib/remark/getContent";
import ImgEl from "@/components/ImgEl";
import { notFound } from "next/navigation";
import { monthNames } from "@/utils/dateVariables";

const EachPainting = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const painting = await getContentData<Painting>(`paintings/${slug}`);

  if (!painting) {
    notFound();
  }

  const date_created = `${monthNames[painting.date_created.getMonth()]} ${painting.date_created.getDate()}, ${painting.date_created.getFullYear()}`;

  return (
    <div className="page-container min-h-screen px-6">
      <h1>Painting: {painting.title}</h1>
      <p>Painted: {date_created}</p>
      <p>Medium: {painting.medium}</p>
      <p>Note: In the future, you may be able to purchase copies of it.</p>
      <ImgEl
        src={painting.thumbnail}
        alt={painting.title}
        blurUrl={painting.blurUrl}
        aspectRatio={painting.aspectRatio}
      />
    </div>
  );
};

export default EachPainting;

export async function generateStaticParams() {
  const content = await getAllContentData<Painting>("paintings");

  return content.map((item) => ({
    slug: item.id,
  }));
}
