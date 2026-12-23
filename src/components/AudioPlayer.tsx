"use client";

import {
  ChangeEvent,
  SyntheticEvent,
  useCallback,
  useRef,
  useState,
} from "react";
import {
  RiPlayLine,
  RiPauseLine,
  RiVolumeUpLine,
  RiVolumeMuteLine,
  RiResetRightLine,
  RiVolumeDownLine,
} from "react-icons/ri";
import InputRange from "@/components/InputRange";

interface Props {
  source: string;
}

const AudioPlayer = ({ source }: Props) => {
  const [playing, setPlaying] = useState<boolean>(false);
  const [vol, setVol] = useState<string>("1");
  const [numericVol, setNumericVol] = useState<number>(1);
  const [muted, setMuted] = useState<boolean>(false);
  const [progress, setProgress] = useState<string>("0");
  const [numericProgress, setNumericProgress] = useState<number>(0);
  const audioEl = useRef<HTMLAudioElement | null>(null);

  const playPauseAudio = useCallback(async (): Promise<void> => {
    if (!audioEl.current) return;

    if (playing) {
      await audioEl.current.pause();

      setPlaying(false);
    } else {
      if (numericProgress >= 1) {
        audioEl.current.currentTime = 0;
      }

      await audioEl.current.play();

      setPlaying(true);
    }
  }, [playing, numericProgress]);

  const changeProgress = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    if (!audioEl.current) return;
    const currentVal = e.target.value;
    const newCurrentTime = parseFloat(currentVal) * audioEl.current.duration;

    audioEl.current.currentTime = newCurrentTime;
    setProgress(currentVal);
    setNumericProgress(parseFloat(currentVal));
  }, []);

  const updateProgress = useCallback(
    async (e: SyntheticEvent<HTMLAudioElement, Event>) => {
      if (!audioEl.current) return;
      const currentProgress =
        e.currentTarget.currentTime / audioEl.current.duration;

      setProgress(currentProgress.toFixed(2));
      setNumericProgress(currentProgress);

      if (currentProgress >= 1) {
        await audioEl.current.pause();
        setPlaying(false);
      }
    },
    [],
  );

  const changeVol = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    if (!audioEl.current) return;
    const currentVal = e.target.value;
    const numericCurrentVal = parseFloat(currentVal);

    audioEl.current.volume = numericCurrentVal;
    setVol(currentVal);
    setNumericVol(numericCurrentVal);
  }, []);

  const muteAudio = useCallback(() => {
    if (!audioEl.current) return;

    if (muted) {
      audioEl.current.muted = false;
      setMuted(false);
    } else {
      audioEl.current.muted = true;
      setMuted(true);
    }
  }, [muted]);

  return (
    <>
      <audio ref={audioEl} onTimeUpdate={updateProgress}>
        <source src={source} type="audio/mpeg" />
        Your browser does not support the audio tag.
      </audio>
      <button type="button" onClick={playPauseAudio} className="text-2xl">
        {playing ? (
          <RiPauseLine />
        ) : numericProgress < 1 ? (
          <RiPlayLine />
        ) : (
          <RiResetRightLine />
        )}
      </button>
      <br />
      <label htmlFor="progress-bar">Progress</label>
      <InputRange
        id="progress-bar"
        val={progress}
        afterChange={changeProgress}
      />
      <button type="button" onClick={muteAudio} className="text-2xl">
        {muted ? (
          <RiVolumeMuteLine />
        ) : numericVol < 0.5 ? (
          <RiVolumeDownLine />
        ) : (
          <RiVolumeUpLine />
        )}
      </button>
      <InputRange id="volume-bar" val={vol} afterChange={changeVol} />
    </>
  );
};

export default AudioPlayer;
