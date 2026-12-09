import React, { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FaPlay,
  FaPause,
  FaStepForward,
  FaStepBackward,
  FaVolumeUp,
  FaVolumeMute,
  FaRedo,
  FaSearch,
  FaHeart,
  FaRegHeart,
  FaRandom,
  FaHome,
  FaListUl,
  FaCommentDots,
  FaMusic,
  FaChevronRight,
} from "react-icons/fa";
import { songsData } from "../constants/data.js";
import TotalSongsScript from "./TotalSongsScript";
import FeedbackForm from "./FeedbackForm";

const formatArtist = (artist) =>
  Array.isArray(artist) ? artist.join(", ") : artist || "Unknown artist";

const coverTone = (name = "") => {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return {
    background: `linear-gradient(145deg, hsl(${hue} 70% 42%), hsl(${(hue + 40) % 360} 65% 28%))`,
  };
};

const GENRES = ["All", "Hip-Hop", "Punjabi", "Romantic", "Other"];

const normalizeGenre = (genre) => {
  const raw = Array.isArray(genre) ? genre.join(" ") : genre;
  if (raw == null || raw === "") return "Other";
  const g = String(raw).toLowerCase();
  if (g.includes("hip")) return "Hip-Hop";
  if (g.includes("punjabi")) return "Punjabi";
  if (g.includes("romantic")) return "Romantic";
  return "Other";
};

const Track = () => {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLooping, setIsLooping] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [liked, setLiked] = useState(() => new Set());
  const [shuffleOn, setShuffleOn] = useState(false);
  const [panel, setPanel] = useState("library"); // library | queue | feedback
  const audioRef = useRef(null);

  const filteredSongs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return songsData.filter((song) => {
      const genreOk =
        activeGenre === "All" || normalizeGenre(song.genre) === activeGenre;
      if (!genreOk) return false;
      if (!q) return true;
      const artist = formatArtist(song.artist_name).toLowerCase();
      const genreText = Array.isArray(song.genre)
        ? song.genre.join(" ")
        : song.genre || "";
      return (
        song.song_name.toLowerCase().includes(q) ||
        artist.includes(q) ||
        String(genreText).toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeGenre]);

  const currentSong = songsData[currentSongIndex];
  const upNext = useMemo(() => {
    const list = [];
    for (let i = 1; i <= 8; i += 1) {
      list.push(songsData[(currentSongIndex + i) % songsData.length]);
    }
    return list;
  }, [currentSongIndex]);

  useEffect(() => {
    if (!audioRef.current) return undefined;
    audioRef.current.src = currentSong.song_url;
    audioRef.current.load();
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSongIndex]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const updateTime = () => setCurrentTime(audio.currentTime || 0);
    const updateDuration = () => setDuration(audio.duration || 0);
    const handleSongEnd = () => {
      if (isLooping) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        handleNextSong();
      }
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleSongEnd);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleSongEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLooping, currentSongIndex]);

  const handleVolumeChange = (e) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  const handleProgressChange = (e) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (time) => {
    if (!time || Number.isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const handlePlayPause = () => setIsPlaying((prev) => !prev);

  const handlePrevSong = () => {
    setCurrentSongIndex(
      (prevIndex) => (prevIndex - 1 + songsData.length) % songsData.length
    );
    setIsPlaying(true);
  };

  const handleNextSong = () => {
    if (shuffleOn) {
      let next = Math.floor(Math.random() * songsData.length);
      if (songsData.length > 1) {
        while (next === currentSongIndex) {
          next = Math.floor(Math.random() * songsData.length);
        }
      }
      setCurrentSongIndex(next);
    } else {
      setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songsData.length);
    }
    setIsPlaying(true);
  };

  const handleSongClick = (indexInFiltered) => {
    const song = filteredSongs[indexInFiltered];
    const realIndex = songsData.findIndex((s) => s.song_url === song.song_url);
    if (realIndex === -1) return;
    setCurrentSongIndex(realIndex);
    setIsPlaying(true);
  };

  const handleLoopToggle = () => setIsLooping((prev) => !prev);

  const toggleLike = (songName) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(songName)) next.delete(songName);
      else next.add(songName);
      return next;
    });
  };

  const Cover = ({ song, className = "" }) =>
    song.cover_image_url ? (
      <img
        src={song.cover_image_url}
        alt={song.song_name}
        className={`object-cover ${className}`}
        loading="lazy"
      />
    ) : (
      <div
        className={`flex items-center justify-center ${className}`}
        style={coverTone(song.song_name)}
      >
        <FaMusic className="text-white/70" />
      </div>
    );

  return (
    <div className="relative min-h-screen text-mist-100">
      <audio ref={audioRef} />

      <div className="mx-auto flex min-h-screen max-w-[1400px] gap-0 lg:gap-4 lg:px-4 lg:pt-4 lg:pb-28">
        {/* Sidebar */}
        <aside className="glass-panel sticky top-4 hidden h-[calc(100vh-7.5rem)] w-56 shrink-0 flex-col rounded-3xl p-4 lg:flex">
          <Link to="/" className="mb-6 flex items-center gap-3 px-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-ember-400 to-ember-600">
              <FaMusic className="text-sm text-ink-950" />
            </div>
            <div>
              <p className="font-display text-lg font-bold leading-none">Geet</p>
              <p className="text-[10px] uppercase tracking-wider text-mist-400">
                Player
              </p>
            </div>
          </Link>

          <nav className="flex flex-1 flex-col gap-1">
            <button
              type="button"
              className={`nav-item ${panel === "library" ? "nav-item-active" : ""}`}
              onClick={() => setPanel("library")}
            >
              <FaHome /> Library
            </button>
            <button
              type="button"
              className={`nav-item ${panel === "queue" ? "nav-item-active" : ""}`}
              onClick={() => setPanel("queue")}
            >
              <FaListUl /> Up next
            </button>
            <button
              type="button"
              className={`nav-item ${panel === "feedback" ? "nav-item-active" : ""}`}
              onClick={() => setPanel("feedback")}
            >
              <FaCommentDots /> Feedback
            </button>
          </nav>

          <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
            <div className="rounded-2xl bg-white/5 p-3">
              <p className="text-xs text-mist-400">Liked this session</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ember-300">
                {liked.size}
              </p>
            </div>
            <p className="px-1 text-[11px] leading-relaxed text-mist-400">
              Tip: use search + genre chips to jump straight to a track.
            </p>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col pb-28 lg:pb-0">
          <header className="sticky top-0 z-20 border-b border-white/5 bg-ink-950/70 px-4 py-4 backdrop-blur-xl lg:rounded-3xl lg:border lg:border-white/10 lg:bg-ink-800/60">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist-400" />
                <input
                  type="text"
                  placeholder="Search songs, artists, genres…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-ink-900/80 py-3 pl-10 pr-4 text-sm text-mist-100 outline-none transition placeholder:text-mist-400 focus:border-ember-400/50 focus:ring-2 focus:ring-ember-400/20"
                />
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <TotalSongsScript />
              </div>
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setActiveGenre(genre)}
                  className={`chip whitespace-nowrap ${
                    activeGenre === genre ? "chip-active" : ""
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-4 p-4 lg:flex-row">
            {/* Now playing / side panels */}
            <section className="glass-panel w-full shrink-0 overflow-hidden rounded-3xl p-5 lg:w-[320px]">
              {panel === "feedback" ? (
                <FeedbackForm />
              ) : panel === "queue" ? (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-xl font-semibold">Up next</h2>
                    <span className="text-xs text-mist-400">Auto queue</span>
                  </div>
                  <div className="space-y-2">
                    {upNext.map((song, i) => (
                      <button
                        key={`${song.song_name}-${i}`}
                        type="button"
                        className="song-row group w-full text-left"
                        onClick={() => {
                          const idx = songsData.findIndex((s) => s.song_url === song.song_url);
                          if (idx !== -1) {
                            setCurrentSongIndex(idx);
                            setIsPlaying(true);
                          }
                        }}
                      >
                        <Cover song={song} className="h-11 w-11 rounded-lg" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {song.song_name}
                          </p>
                          <p className="truncate text-xs text-mist-400">
                            {formatArtist(song.artist_name)}
                          </p>
                        </div>
                        <FaChevronRight className="text-xs text-mist-400 opacity-0 transition group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-mist-400">
                    Queue follows your current track order
                    {shuffleOn ? " · shuffle may jump around" : ""}.
                  </p>
                </div>
              ) : (
                <div className="flex h-full flex-col">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-ember-400">
                    Now playing
                  </p>
                  <div className="relative mx-auto mt-4 w-full max-w-[240px]">
                    <div className="absolute inset-0 animate-pulse-ring rounded-[1.75rem] bg-ember-400/20 blur-xl" />
                    <Cover
                      song={currentSong}
                      className="relative aspect-square w-full rounded-[1.75rem] shadow-soft"
                    />
                  </div>
                  <div className="mt-5 text-center">
                    <h2 className="font-display text-2xl font-semibold leading-tight">
                      {currentSong.song_name}
                    </h2>
                    <p className="mt-1 text-sm text-mist-300">
                      {formatArtist(currentSong.artist_name)}
                    </p>
                    <div className="mt-3 flex justify-center gap-2">
                      <span className="chip">
                        {normalizeGenre(currentSong.genre)}
                      </span>
                      <button
                        type="button"
                        className="chip"
                        onClick={() => toggleLike(currentSong.song_name)}
                        aria-label="Like song"
                      >
                        {liked.has(currentSong.song_name) ? (
                          <FaHeart className="text-ember-400" />
                        ) : (
                          <FaRegHeart />
                        )}
                        Like
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 lg:hidden">
                    <button
                      type="button"
                      className="nav-item"
                      onClick={() => setPanel("queue")}
                    >
                      <FaListUl /> See up next
                    </button>
                    <button
                      type="button"
                      className="nav-item"
                      onClick={() => setPanel("feedback")}
                    >
                      <FaCommentDots /> Send feedback
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Playlist */}
            <section className="glass-panel min-h-[420px] flex-1 overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                <div>
                  <h2 className="font-display text-xl font-semibold">Browse</h2>
                  <p className="text-xs text-mist-400">
                    {`${filteredSongs.length} ${
                      filteredSongs.length === 1 ? "track" : "tracks"
                    }${searchQuery ? ` for “${searchQuery}”` : ""}`}
                  </p>
                </div>
                <button
                  type="button"
                  className="chip lg:hidden"
                  onClick={() =>
                    setPanel((p) => (p === "library" ? "feedback" : "library"))
                  }
                >
                  {panel === "feedback" ? "Back to player" : "Feedback"}
                </button>
              </div>

              <div className="max-h-[calc(100vh-22rem)] space-y-1 overflow-y-auto px-2 py-2 sm:px-3">
                {filteredSongs.length === 0 ? (
                  <div className="px-4 py-16 text-center text-mist-400">
                    No songs match that search. Try another artist or genre.
                  </div>
                ) : (
                  filteredSongs.map((song, index) => {
                    const isActive = song.song_url === currentSong.song_url;
                    return (
                      <div
                        key={`${song.song_name}-${song.song_url}`}
                        className={`song-row group ${isActive ? "song-row-active" : ""}`}
                        onClick={() => handleSongClick(index)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSongClick(index);
                        }}
                        role="button"
                        tabIndex={0}
                      >
                        <div className="relative">
                          <Cover song={song} className="h-12 w-12 rounded-xl" />
                          {isActive && isPlaying && (
                            <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-ink-950/45">
                              <span className="flex gap-0.5">
                                <span className="h-3 w-0.5 animate-pulse bg-ember-400" />
                                <span className="h-4 w-0.5 animate-pulse bg-ember-400 [animation-delay:120ms]" />
                                <span className="h-2 w-0.5 animate-pulse bg-ember-400 [animation-delay:240ms]" />
                              </span>
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`truncate text-sm font-medium ${
                              isActive ? "text-ember-300" : ""
                            }`}
                          >
                            {song.song_name}
                          </p>
                          <p className="truncate text-xs text-mist-400">
                            {formatArtist(song.artist_name)}
                            {song.genre ? ` · ${normalizeGenre(song.genre)}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="rounded-full p-2 text-mist-400 opacity-70 transition hover:bg-white/5 hover:text-ember-400 group-hover:opacity-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(song.song_name);
                          }}
                          aria-label="Toggle like"
                        >
                          {liked.has(song.song_name) ? (
                            <FaHeart className="text-ember-400" />
                          ) : (
                            <FaRegHeart />
                          )}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Sticky player dock */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/85 px-3 py-3 backdrop-blur-2xl sm:px-6">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="w-10 shrink-0 text-right text-[11px] tabular-nums text-mist-400">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleProgressChange}
              className="range-ember flex-1"
              aria-label="Seek"
            />
            <span className="w-10 shrink-0 text-[11px] tabular-nums text-mist-400">
              {formatTime(duration)}
            </span>
          </div>

          <div className="grid grid-cols-[1fr_auto] items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <div className="flex min-w-0 items-center gap-3">
              <Cover
                song={currentSong}
                className="h-12 w-12 shrink-0 rounded-xl sm:h-14 sm:w-14"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold sm:text-base">
                  {currentSong.song_name}
                </p>
                <p className="truncate text-xs text-mist-400">
                  {formatArtist(currentSong.artist_name)}
                </p>
              </div>
              <button
                type="button"
                className="hidden rounded-full p-2 text-mist-400 transition hover:text-ember-400 sm:inline-flex"
                onClick={() => toggleLike(currentSong.song_name)}
                aria-label="Like current song"
              >
                {liked.has(currentSong.song_name) ? (
                  <FaHeart className="text-ember-400" />
                ) : (
                  <FaRegHeart />
                )}
              </button>
            </div>

            <div className="flex items-center justify-end gap-1 sm:justify-center sm:gap-2">
              <button
                type="button"
                onClick={() => setShuffleOn((s) => !s)}
                className={`rounded-full p-2.5 transition ${
                  shuffleOn
                    ? "bg-ember-400/20 text-ember-300"
                    : "text-mist-400 hover:bg-white/5 hover:text-mist-100"
                }`}
                aria-label="Shuffle"
                title="Shuffle"
              >
                <FaRandom />
              </button>
              <button
                type="button"
                onClick={handlePrevSong}
                className="rounded-full p-2.5 text-mist-200 transition hover:bg-white/5"
                aria-label="Previous"
              >
                <FaStepBackward />
              </button>
              <button
                type="button"
                onClick={handlePlayPause}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-ember-300 to-ember-500 text-ink-950 shadow-glow transition hover:brightness-110"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <FaPause />
                ) : (
                  <FaPlay className="ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={handleNextSong}
                className="rounded-full p-2.5 text-mist-200 transition hover:bg-white/5"
                aria-label="Next"
              >
                <FaStepForward />
              </button>
              <button
                type="button"
                onClick={handleLoopToggle}
                className={`rounded-full p-2.5 transition ${
                  isLooping
                    ? "bg-ember-400/20 text-ember-300"
                    : "text-mist-400 hover:bg-white/5 hover:text-mist-100"
                }`}
                aria-label="Loop"
                title="Loop"
              >
                <FaRedo />
              </button>
            </div>

            <div className="hidden items-center justify-end gap-2 sm:flex">
              <button
                type="button"
                className="rounded-full p-2 text-mist-400"
                onClick={() => setVolume((v) => (v === 0 ? 50 : 0))}
                aria-label="Mute"
              >
                {volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className="range-ember w-28"
                aria-label="Volume"
              />
              <button
                type="button"
                onClick={() => setPanel("feedback")}
                className="ml-2 hidden items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-mist-300 transition hover:border-ember-400/40 hover:text-ember-300 lg:inline-flex"
              >
                <FaCommentDots /> Feedback
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Track;
