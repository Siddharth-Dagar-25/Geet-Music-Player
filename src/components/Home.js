import React from "react";
import { Link } from "react-router-dom";
import { FaPlay, FaHeadphones, FaMusic } from "react-icons/fa";
import TotalSongsScript from "./TotalSongsScript";
import { songsData } from "../constants/data";

const coverTone = (name = "") => {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return {
    background: `linear-gradient(145deg, hsl(${hue} 72% 42%), hsl(${(hue + 48) % 360} 62% 26%))`,
  };
};

const Home = () => {
  const featured = songsData.slice(0, 6);

  return (
    <div className="relative min-h-screen overflow-hidden text-mist-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-16 h-72 w-72 animate-pulse-ring rounded-full bg-ember-400/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 animate-float rounded-full bg-orange-500/10 blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-ember-400 to-ember-600 shadow-glow">
            <FaHeadphones className="text-ink-950" />
          </div>
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-mist-100">
              Geet
            </p>
            <p className="text-xs text-mist-400">Music, instantly</p>
          </div>
        </div>
        <Link
          to="/track"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-mist-200 transition hover:border-ember-400/40 hover:text-ember-300"
        >
          Open player
        </Link>
      </header>

      <main className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
        <section className="animate-fade-up">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-ember-400">
            Instant playback
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] text-mist-100 sm:text-6xl lg:text-7xl">
            Feel every
            <span className="block bg-gradient-to-r from-ember-300 via-ember-400 to-orange-500 bg-clip-text text-transparent">
              beat
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-mist-300">
            A lightweight web player built for speed — search, skip, and loop
            without waiting around.
          </p>

          <div className="mt-4 min-h-[2rem]">
            <TotalSongsScript />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/track"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-ember-400 to-ember-600 px-7 py-3.5 text-base font-semibold text-ink-950 shadow-glow transition hover:brightness-110"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950/15 transition group-hover:scale-110">
                <FaPlay className="ml-0.5 text-sm" />
              </span>
              Listen now
            </Link>
            <div className="flex items-center gap-2 text-sm text-mist-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              No account · No lag
            </div>
          </div>
        </section>

        <section className="relative animate-fade-up [animation-delay:120ms]">
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5">
            <div className="mb-4 flex items-center justify-between px-1">
              <p className="text-sm font-medium text-mist-300">In the mix</p>
              <p className="text-xs text-mist-400">{songsData.length} tracks</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {featured.map((song, i) => (
                <div
                  key={song.song_name}
                  className={`relative overflow-hidden rounded-2xl ${
                    i === 0
                      ? "col-span-2 aspect-[2/1] sm:col-span-2 sm:row-span-2 sm:aspect-square"
                      : "aspect-square"
                  }`}
                  style={
                    song.cover_image_url
                      ? undefined
                      : coverTone(song.song_name)
                  }
                >
                  {song.cover_image_url ? (
                    <img
                      src={song.cover_image_url}
                      alt={song.song_name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-start justify-end p-3">
                      <FaMusic className="mb-auto mt-2 text-white/50" />
                      <p className="line-clamp-2 text-sm font-semibold text-white">
                        {song.song_name}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-900/90 to-transparent" />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
