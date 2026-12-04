"use client";

import {
  ChangeEvent,
  SyntheticEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

interface Props {
  source: string;
}

const AudioPlayer = ({ source }: Props) => {
  const [playing, setPlaying] = useState<boolean>(false);
  const [vol, setVol] = useState<string>("1");
  const [progress, setProgress] = useState<string>("0");
  const audioEl = useRef<HTMLAudioElement | null>(null);

  const playPauseAudio = useCallback(async (): Promise<void> => {
    if (!audioEl.current) return;

    if (playing) {
      await audioEl.current.pause();

      setPlaying(false);
    } else {
      await audioEl.current.play();

      setPlaying(true);
    }
  }, [playing]);

  const changeProgress = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    if (!audioEl.current) return;
    const currentVal = e.target.value;
    const newCurrentTime = parseFloat(currentVal) * audioEl.current.duration;

    audioEl.current.currentTime = newCurrentTime;
    setProgress(currentVal);
  }, []);

  const updateProgress = useCallback(
    (e: SyntheticEvent<HTMLAudioElement, Event>) => {
      if (!audioEl.current) return;
      const currentProgress =
        e.currentTarget.currentTime / audioEl.current.duration;

      setProgress(currentProgress.toFixed(2));
    },
    [],
  );

  const changeVol = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    if (!audioEl.current) return;
    const currentVal = e.target.value;

    audioEl.current.volume = parseFloat(currentVal);
    setVol(currentVal);
  }, []);

  return (
    <>
      <audio ref={audioEl} onTimeUpdate={updateProgress}>
        <source src={source} type="audio/mpeg" />
        Your browser does not support the audio tag.
      </audio>
      <button type="button" onClick={playPauseAudio}>
        {playing ? "Pause" : "Play"}
      </button>
      <br />
      <label htmlFor="progress-bar">Progress</label>
      <input
        className="block"
        id="progress-bar"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={progress}
        onChange={changeProgress}
      />
      <label htmlFor="volume-bar">Volume</label>
      <input
        className="block"
        id="volume-bar"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={vol}
        onChange={changeVol}
      />
    </>
  );
};

export default AudioPlayer;
