import {
  Book,
  getAllContentData,
  getContentData,
} from "@/lib/remark/getContent";
import ImgEl from "@/components/ImgEl";
import { notFound } from "next/navigation";
import { monthNames } from "@/utils/dateVariables";
import Link from "next/link";

const EachBook = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const book = await getContentData<Book>(`books/${slug}`);

  if (!book) {
    notFound();
  }

  const date_published = `${monthNames[book.published_date.getMonth()]} ${book.published_date.getDate()}, ${book.published_date.getFullYear()}`;

  return (
    <div className="page-container min-h-screen px-6">
      <h1>Book: {book.title}</h1>
      <p>Published: {date_published}</p>
      <p>{book.content}</p>
      <Link href={book.amazon_link} target="_blank">
        More Details on Amazon
      </Link>
      <ImgEl
        src={book.cover_image}
        alt={book.title}
        blurUrl={book.blurUrl}
        aspectRatio={book.aspectRatio}
      />
    </div>
  );
};

export default EachBook;

export async function generateStaticParams() {
  const content = await getAllContentData<Book>("books");

  return content.map((item) => ({
    slug: item.id,
  }));
}
