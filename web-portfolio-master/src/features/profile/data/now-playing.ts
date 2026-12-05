export type NowPlayingTrack = {
  title: string;
  artist: string;
  album: string;
  caption: string;
  /** Replaces the caption with a heart glyph in the collage. */
  lovedBy?: boolean;
  artwork: string;
  previewUrl: string;
  listenUrl: string;
};

export const NOW_PLAYING_TRACKS: NowPlayingTrack[] = [];
