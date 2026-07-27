"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface OfficialFootagePlayerProps {
  sourceUrls: readonly string[];
  title: string;
}

type PlayerStatus = "loading" | "ready" | "error";

const PLAYBACK_TIMEOUT_MS = 10_000;

async function resolveSourceUrl(pageUrl: string) {
  const response = await fetch(
    `/api/footage/resolve?url=${encodeURIComponent(pageUrl)}`,
  );
  if (!response.ok) return null;

  const data = (await response.json()) as {
    streamUrl?: string;
    sourceUrl?: string;
  };

  if (!data.streamUrl) return null;

  return {
    streamUrl: data.streamUrl,
    sourceUrl: data.sourceUrl ?? pageUrl,
  };
}

function isLandscapeFootage(video: HTMLVideoElement) {
  return video.videoWidth > 0 && video.videoWidth >= video.videoHeight;
}

function waitForVideoFrames(
  video: HTMLVideoElement,
  timeoutMs: number,
): Promise<boolean> {
  if (
    video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
    video.videoWidth > 0 &&
    isLandscapeFootage(video)
  ) {
    return Promise.resolve(true);
  }

  return new Promise((resolve) => {
    let settled = false;

    const finish = (success: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("canplay", onCanPlay);
      resolve(success);
    };

    const hasFrames = () =>
      video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
      isLandscapeFootage(video);

    const onPlaying = () => {
      if (hasFrames()) finish(true);
    };

    const onLoadedData = () => {
      if (hasFrames()) finish(true);
    };

    const onCanPlay = () => {
      void video.play().catch(() => undefined);
    };

    const timer = window.setTimeout(() => finish(false), timeoutMs);

    video.addEventListener("playing", onPlaying);
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("canplay", onCanPlay);

    void video.play().catch(() => undefined);
  });
}

export function OfficialFootagePlayer({
  sourceUrls,
  title,
}: OfficialFootagePlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [status, setStatus] = useState<PlayerStatus>("loading");
  const [activeSourceUrl, setActiveSourceUrl] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const sourcesKey = sourceUrls.join("|");

  const toggleMute = useCallback(() => {
    setIsMuted((current) => !current);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
    if (!isMuted) {
      void video.play().catch(() => undefined);
    }
  }, [isMuted]);

  useEffect(() => {
    let cancelled = false;

    const cleanupPlayback = () => {
      hlsRef.current?.destroy();
      hlsRef.current = null;

      const video = videoRef.current;
      if (!video) return;

      video.pause();
      video.removeAttribute("src");
      video.load();
    };

    const markReady = () => {
      if (cancelled) return;
      setStatus("ready");
    };

    const attachStream = async (streamUrl: string, sourceUrl: string) => {
      const video = videoRef.current;
      if (!video || cancelled) return false;

      cleanupPlayback();
      setActiveSourceUrl(sourceUrl);
      setStatus("loading");

      video.muted = true;
      video.playsInline = true;
      video.loop = true;

      const confirmPlayback = async () => {
        const hasFrames = await waitForVideoFrames(video, PLAYBACK_TIMEOUT_MS);
        if (!hasFrames || cancelled) {
          cleanupPlayback();
          return false;
        }
        markReady();
        return true;
      };

      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = streamUrl;

        const loaded = await new Promise<boolean>((resolve) => {
          const onError = () => resolve(false);
          video.addEventListener(
            "loadeddata",
            () => {
              void confirmPlayback().then(resolve);
            },
            { once: true },
          );
          video.addEventListener("error", onError, { once: true });
        });

        return loaded;
      }

      if (!Hls.isSupported()) return false;

      return await new Promise<boolean>((resolve) => {
        const hls = new Hls({
          enableWorker: true,
          maxMaxBufferLength: 30,
          enableWebVTT: false,
          enableCEA708Captions: false,
          startLevel: -1,
          capLevelToPlayerSize: true,
        });
        hlsRef.current = hls;

        let settled = false;
        const finish = (success: boolean) => {
          if (settled) return;
          settled = true;
          resolve(success);
        };

        hls.loadSource(streamUrl);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          void confirmPlayback().then(finish);
        });

        hls.on(Hls.Events.ERROR, (_, data) => {
          if (!data.fatal) return;
          cleanupPlayback();
          finish(false);
        });
      });
    };

    async function loadFootage() {
      setStatus("loading");
      setActiveSourceUrl(null);

      for (const pageUrl of sourceUrls) {
        if (cancelled) return;

        try {
          const resolved = await resolveSourceUrl(pageUrl);
          if (!resolved || cancelled) continue;

          const played = await attachStream(
            resolved.streamUrl,
            resolved.sourceUrl,
          );
          if (played && !cancelled) return;
        } catch {
          continue;
        }
      }

      if (!cancelled) setStatus("error");
    }

    void loadFootage();

    return () => {
      cancelled = true;
      cleanupPlayback();
    };
  }, [sourcesKey]);

  if (status === "error") {
    return (
      <div className="official-footage-player absolute inset-0 z-0 flex flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center">
        <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase">
          Footage unavailable
        </p>
        {sourceUrls[0] && (
          <a
            href={sourceUrls[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 text-xs tracking-wide text-white/50 underline-offset-4 hover:text-white/80 hover:underline"
          >
            Watch on {new URL(sourceUrls[0]).hostname}
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="official-footage-player absolute inset-0 z-0 overflow-hidden bg-black">
      <video
        ref={videoRef}
        title={title}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        className={`h-full w-full object-cover object-center transition-opacity duration-700 ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />
      {status === "ready" && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute footage" : "Mute footage"}
          aria-pressed={!isMuted}
          className="official-footage-player__mute absolute right-3 bottom-3 z-20 flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-black/55 text-white/80 backdrop-blur-sm transition-colors hover:border-[var(--broadcast-accent,#c9a44d)]/45 hover:text-[var(--broadcast-accent,#c9a44d)]"
        >
          {isMuted ? <VolumeMutedIcon /> : <VolumeOnIcon />}
        </button>
      )}
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <p className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
            Loading footage
          </p>
        </div>
      )}
      {activeSourceUrl && (
        <a
          href={activeSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sr-only"
        >
          Official source
        </a>
      )}
    </div>
  );
}

function VolumeMutedIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="m22 9-6 6" />
      <path d="m16 9 6 6" />
    </svg>
  );
}

function VolumeOnIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}
