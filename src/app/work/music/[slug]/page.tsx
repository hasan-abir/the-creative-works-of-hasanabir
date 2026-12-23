import {
  Song,
  getContentData,
  getAllContentData,
} from "@/lib/remark/getContent";
import { notFound } from "next/navigation";
import AudioPlayer from "@/components/AudioPlayer";
import { monthNames } from "@/utils/dateVariables";

const EachSong = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const song = await getContentData<Song>(`music/${slug}`);

  if (!song) {
    notFound();
  }
  const date_created = `${monthNames[song.date_created.getMonth()]} ${song.date_created.getDate()}, ${song.date_created.getFullYear()}`;

  return (
    <div className="page-container min-h-screen px-6">
      <h1>Song: {song.title}</h1>
      <h2>
        Composed with a Steel Guitar, Musescore 3 (Sheet music), and LMMS (DAW)
      </h2>
      <p>Composed: {date_created}</p>
      <p>
        Major VSTs/Sample Packs:{" "}
        {song.vsts.map((vst) => {
          return (
            <span key={vst} className="block">
              {vst}
            </span>
          );
        })}
      </p>
      <p>
        Note: In the future, you may be able to listen to it on streaming
        platforms.
      </p>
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
