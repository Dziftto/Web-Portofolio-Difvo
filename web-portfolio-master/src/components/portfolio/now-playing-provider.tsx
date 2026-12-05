"use client";

import React, { createContext, useContext, useRef, useState } from "react";

import {
  NOW_PLAYING_TRACKS,
  type NowPlayingTrack,
} from "@/features/profile/data/now-playing";

interface NowPlayingContextValue {
  currentTrack: NowPlayingTrack;
  isPlaying: (track: NowPlayingTrack) => boolean;
  progress: (track: NowPlayingTrack) => number;
  togglePlay: (track: NowPlayingTrack) => void;
}

const NowPlayingContext = createContext<NowPlayingContextValue | null>(null);

export function NowPlayingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTrack, setCurrentTrack] = useState<NowPlayingTrack>(
    NOW_PLAYING_TRACKS[0]
  );
  const [playing, setPlaying] = useState(false);
  const [trackProgress, setTrackProgress] = useState(0);

  // Which preview is actually loaded in the element. Kept in a ref because
  // togglePlay must know it synchronously - reading render state there would be
  // stale right after a switch.
  const loadedPreviewRef = useRef<string | null>(null);

  const togglePlay = (track: NowPlayingTrack) => {
    const audio = audioRef.current;
    if (!audio) return;

    const isLoadedTrack = loadedPreviewRef.current === track.previewUrl;

    if (isLoadedTrack && !audio.paused) {
      audio.pause();
      return;
    }

    if (!isLoadedTrack) {
      // Assigning src here only - React must not also write the attribute,
      // otherwise the reload aborts the play() that follows.
      loadedPreviewRef.current = track.previewUrl;
      setCurrentTrack(track);
      setTrackProgress(0);
      audio.src = track.previewUrl;
    } else if (audio.ended) {
      // Replaying the same preview after it finished needs a rewind.
      audio.currentTime = 0;
      setTrackProgress(0);
    }

    void audio.play().catch(() => {});
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setTrackProgress((audio.currentTime / audio.duration) * 100);
  };

  const handleEnded = () => {
    setPlaying(false);
    setTrackProgress(0);
  };

  const isPlaying = (track: NowPlayingTrack) =>
    playing && currentTrack.previewUrl === track.previewUrl;

  const progress = (track: NowPlayingTrack) =>
    currentTrack.previewUrl === track.previewUrl ? trackProgress : 0;

  return (
    <NowPlayingContext.Provider
      value={{ currentTrack, isPlaying, progress, togglePlay }}
    >
      {children}
      {/*
        No src prop: the source is managed imperatively in togglePlay so React
        re-renders can never reset the element mid-playback. playing/ended are
        derived from the element's own events, keeping the button in sync with
        what is actually audible.
      */}
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </NowPlayingContext.Provider>
  );
}

export function useNowPlaying() {
  const ctx = useContext(NowPlayingContext);
  if (!ctx) {
    throw new Error("useNowPlaying must be used within NowPlayingProvider");
  }
  return ctx;
}
