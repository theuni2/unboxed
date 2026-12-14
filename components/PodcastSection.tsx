"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LATEST_EPISODE_NUMBER, PODCAST_EPISODES, type PodcastEpisode } from "@/data/unboxed";

interface PodcastSectionProps {
  selectedEpisodeNumber: string;
  onSelectEpisode: (episodeNumber: string) => void;
}

const DEMO_DURATION = 30;

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function PodcastSection({
  selectedEpisodeNumber,
  onSelectEpisode,
}: PodcastSectionProps) {
  const currentEpisode: PodcastEpisode =
    PODCAST_EPISODES.find((ep) => ep.number === selectedEpisodeNumber) ??
    PODCAST_EPISODES[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(DEMO_DURATION);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const stopPlayback = () => {
    setIsPlaying(false);
    clearInterval(timerRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  useEffect(() => {
    stopPlayback();
    setCurrentTime(0);

    if (currentEpisode.audioUrl) {
      const audio = new Audio(currentEpisode.audioUrl);
      audioRef.current = audio;

      const onTimeUpdate = () => {
        const dur = Number.isFinite(audio.duration) ? audio.duration : DEMO_DURATION;
        setDuration(dur);
        setCurrentTime(audio.currentTime);
      };
      const onEnded = () => stopPlayback();

      audio.addEventListener("timeupdate", onTimeUpdate);
      audio.addEventListener("ended", onEnded);

      return () => {
        audio.pause();
        audio.removeEventListener("timeupdate", onTimeUpdate);
        audio.removeEventListener("ended", onEnded);
        audioRef.current = null;
      };
    }

    audioRef.current = null;
    setDuration(DEMO_DURATION);
    return () => clearInterval(timerRef.current);
  }, [currentEpisode.audioUrl, currentEpisode.number]);

  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    setIsPlaying(true);

    if (audioRef.current) {
      audioRef.current.play().catch(() => stopPlayback());
    } else {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev + 1 >= DEMO_DURATION) {
            stopPlayback();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
  };

  const handleScrub = (value: number) => {
    const pct = value / 100;
    if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
      const next = pct * audioRef.current.duration;
      audioRef.current.currentTime = next;
      setCurrentTime(next);
    } else {
      setCurrentTime(Math.round(pct * DEMO_DURATION));
    }
  };

  const progressPct = duration ? Math.round((currentTime / duration) * 100) : 0;
  const statusLabel = currentEpisode.audioUrl
    ? `Episode ${currentEpisode.number} preview`
    : isPlaying
      ? `Playing demo timer · Ep ${currentEpisode.number}`
      : `Episode ${currentEpisode.number} preview (add audio URL in data/unboxed.ts)`;

  // Published episodes only show platforms they are really available on.
  const showLink = (url: string) => !currentEpisode.youtubeId || !url.startsWith("#");

  return (
    <section
      id="podcast"
      className="section section-podcast"
      tabIndex={-1}
      aria-labelledby="podcast-heading"
    >
      <div className="container-shell">
        <div className="section-header">
          <p className="section-marker">03 PODCAST</p>
          <h2 id="podcast-heading" className="section-title">
            Conversations beyond the box
          </h2>
          <p className="section-subcopy">
            Each episode, a person from a different field shares their experiences, challenges and journey of going beyond expectations.
          </p>
        </div>

        <div className="podcast-layout">
          <article className="featured-episode" aria-live="polite">
            <div className="featured-top">
              <div className="podcast-artwork" aria-hidden="true">
                <Image
                  src="/images/unboxed-logo.jpg"
                  alt=""
                  width={92}
                  height={92}
                  className="podcast-artwork-img"
                />
                <span className="art-ep">EP {currentEpisode.number}</span>
              </div>
              <div className="featured-info">
                <span className="featured-badge">
                  {currentEpisode.number === LATEST_EPISODE_NUMBER
                    ? "Latest Episode"
                    : `Episode ${currentEpisode.number}`}
                </span>
                <h3 className="featured-title">{currentEpisode.title}</h3>
                <p className="featured-meta">
                  Episode {currentEpisode.number} · {currentEpisode.guest} ·{" "}
                  {currentEpisode.duration}
                </p>
              </div>
            </div>

            <p className="featured-desc">{currentEpisode.description}</p>

            {currentEpisode.youtubeId ? (
              <iframe
                key={currentEpisode.youtubeId}
                className="episode-video"
                src={`https://www.youtube.com/embed/${currentEpisode.youtubeId}`}
                title={`${currentEpisode.title} with ${currentEpisode.guest} (YouTube video)`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <div className="audio-player" aria-label="Episode audio preview">
                <button
                  type="button"
                  className="play-toggle"
                  aria-pressed={isPlaying}
                  aria-label={isPlaying ? "Pause episode preview" : "Play episode preview"}
                  onClick={togglePlay}
                >
                  <svg className="icon-play" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M6.5 4.5L15.5 10L6.5 15.5V4.5Z" fill="currentColor" />
                  </svg>
                  <svg className="icon-pause" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="5.5" y="4.5" width="3" height="11" rx="1" fill="currentColor" />
                    <rect x="11.5" y="4.5" width="3" height="11" rx="1" fill="currentColor" />
                  </svg>
                </button>
                <div className="player-track">
                  <div className="player-labels">
                    <span>{statusLabel}</span>
                    <span>
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>
                  <input
                    type="range"
                    className="player-scrubber"
                    min={0}
                    max={100}
                    value={progressPct}
                    onChange={(e) => handleScrub(Number(e.target.value))}
                    aria-label="Audio preview progress"
                  />
                </div>
              </div>
            )}

            <div className="platform-links" aria-label="Listen on podcast platforms">
              {showLink(currentEpisode.spotifyUrl) && (
                <a className="platform-pill" href={currentEpisode.spotifyUrl}>
                  <span className="platform-dot spotify" aria-hidden="true" />
                  Spotify
                </a>
              )}
              {showLink(currentEpisode.appleUrl) && (
                <a className="platform-pill" href={currentEpisode.appleUrl}>
                  <span className="platform-dot apple" aria-hidden="true" />
                  Apple Podcasts
                </a>
              )}
              {showLink(currentEpisode.youtubeUrl) && (
                <a className="platform-pill" href={currentEpisode.youtubeUrl}>
                  <span className="platform-dot youtube" aria-hidden="true" />
                  YouTube
                </a>
              )}
            </div>
          </article>

          <div className="episode-list-wrap">
            <div className="episode-list-header">
              <span>All episodes</span>
              <span>Select an episode to preview</span>
            </div>
            <ul className="episode-list">
              {PODCAST_EPISODES.map((ep) => {
                const isSelected = ep.number === currentEpisode.number;
                return (
                  <li key={ep.number}>
                    <button
                      type="button"
                      className={isSelected ? "episode-row is-active" : "episode-row"}
                      aria-pressed={isSelected}
                      onClick={() => onSelectEpisode(ep.number)}
                    >
                      <span className="ep-num">{ep.number}</span>
                      <span className="ep-main">
                        <span className="ep-title">{ep.listTitle}</span>
                        <span className="ep-meta">
                          {ep.guest} · {ep.field} · {ep.date}
                        </span>
                      </span>
                      <span className="ep-action">{isSelected ? "Playing" : "Select →"}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
