import {
  Song,
  getContentData,
  getAllContentData,
} from "@/lib/remark/getContent";
import { notFound } from "next/navigation";
import AudioPlayer from "@/components/AudioPlayer";

const EachSong = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const song = await getContentData<Song>(`music/${slug}`);

  if (!song) {
    notFound();
  }

  return (
    <div className="page-container min-h-screen px-6">
      <h1>Song (made with LMMS): {song.title}</h1>
      <AudioPlayer source={song.song_preview} />
    </div>
  );
};

export default EachSong;

export async function generateStaticParams() {
  const content = await getAllContentData<Song>("music");

  return content.map((item) => ({
    slug: item.id,
  }));
}
