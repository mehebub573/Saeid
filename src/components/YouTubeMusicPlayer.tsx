import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { Volume2, VolumeX, ExternalLink, Music } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

export interface MusicPlayerHandle {
  startMusic: () => void;
}

interface YouTubeMusicPlayerProps {
  isCardOpened: boolean;
}

export const YouTubeMusicPlayer = forwardRef<MusicPlayerHandle, YouTubeMusicPlayerProps>(
  function YouTubeMusicPlayer({ isCardOpened }, ref) {
    const playerContainerRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayerInstance | null>(null);
    const pendingPlayRef = useRef(false);

    const [isPlaying, setIsPlaying] = useState(false);
    const [isReady, setIsReady] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [showTrackInfo, setShowTrackInfo] = useState(false);

    useEffect(() => {
      let mounted = true;

      const initPlayer = () => {
        if (!mounted || !playerContainerRef.current || playerRef.current || !window.YT?.Player) {
          return;
        }
        try {
          playerRef.current = new window.YT.Player(playerContainerRef.current, {
            videoId: WEDDING_DATA.music.youtubeId,
            playerVars: {
              autoplay: 0,
              controls: 0,
              disablekb: 1,
              fs: 0,
              loop: 1,
              playlist: WEDDING_DATA.music.youtubeId,
              modestbranding: 1,
              playsinline: 1,
              rel: 0,
              origin: window.location.origin,
            },
            events: {
              onReady: (event) => {
                if (!mounted) return;
                setIsReady(true);
                event.target.setVolume(75);
                if (pendingPlayRef.current) {
                  pendingPlayRef.current = false;
                  try {
                    event.target.unMute();
                    event.target.playVideo();
                  } catch {
                    // Browser autoplay policy may require explicit toggle tap
                  }
                }
              },
              onStateChange: (event) => {
                if (!mounted) return;
                // 1 = PLAYING, 0 = ENDED
                if (event.data === 1) {
                  setIsPlaying(true);
                } else if (event.data === 2 || event.data === 0) {
                  setIsPlaying(false);
                }
              },
              onError: () => {
                if (!mounted) return;
                setHasError(true);
                setIsPlaying(false);
              },
            },
          });
        } catch {
          setHasError(true);
        }
      };

      if (window.YT?.Player) {
        initPlayer();
      } else {
        const previousCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          previousCallback?.();
          initPlayer();
        };

        if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
          const script = document.createElement('script');
          script.src = 'https://www.youtube.com/iframe_api';
          script.async = true;
          script.onerror = () => {
            if (mounted) setHasError(true);
          };
          document.head.appendChild(script);
        }
      }

      return () => {
        mounted = false;
        if (playerRef.current) {
          try {
            playerRef.current.destroy();
          } catch {
            // ignore cleanup errors
          }
          playerRef.current = null;
        }
      };
    }, []);

    const startPlayback = () => {
      if (playerRef.current && isReady) {
        try {
          playerRef.current.unMute();
          playerRef.current.setVolume(75);
          playerRef.current.playVideo();
          setIsPlaying(true);
        } catch {
          pendingPlayRef.current = true;
        }
      } else {
        pendingPlayRef.current = true;
      }
    };

    useImperativeHandle(ref, () => ({
      startMusic: () => {
        startPlayback();
      },
    }));

    const handleToggleMusic = () => {
      if (hasError) {
        setShowTrackInfo((prev) => !prev);
        return;
      }

      if (!playerRef.current || !isReady) {
        pendingPlayRef.current = true;
        setShowTrackInfo(true);
        return;
      }

      if (isPlaying) {
        try {
          playerRef.current.pauseVideo();
          setIsPlaying(false);
        } catch {
          setIsPlaying(false);
        }
      } else {
        startPlayback();
      }
    };

    return (
      <>
        {/* Hidden 1x1 YouTube IFrame container for background wedding mashup playback */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 right-0 h-px w-px overflow-hidden opacity-[0.01]"
        >
          <div ref={playerContainerRef} />
        </div>

        {/* Floating top-right emerald sound button matching the video */}
        <div className="fixed right-4 top-4 z-50 flex flex-col items-end gap-2 sm:right-6 sm:top-6">
          <div className="flex items-center gap-2">
            {isCardOpened && (
              <button
                type="button"
                onClick={() => setShowTrackInfo((prev) => !prev)}
                className="hidden items-center gap-2 rounded-full border border-[#b8924a]/40 bg-[#14332a]/90 px-3.5 py-2 text-xs font-medium tracking-wide text-[#f3ece0] shadow-lg backdrop-blur-md transition hover:bg-[#1a4237] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d7b56d] sm:inline-flex"
                aria-label="Toggle music track details"
              >
                <Music className="h-3.5 w-3.5 text-[#d7b56d]" />
                <span className="max-w-[170px] truncate">
                  {isPlaying ? 'Playing: Wedding Mashup 3.0' : 'Wedding Mashup 3.0'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              title={isPlaying ? 'Mute / Pause Music' : 'Play Wedding Mashup 3.0'}
              className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b56d]/50 bg-[#17392f]/95 text-[#f3ece0] shadow-lg backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-[#1f4b3e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d7b56d]"
            >
              {isPlaying ? (
                <Volume2 className="h-5 w-5 text-[#e6c882]" />
              ) : (
                <VolumeX className="h-5 w-5 text-[#d6c8ad]" />
              )}
            </button>
          </div>

          {showTrackInfo && (
            <div className="w-64 rounded-xl border border-[#b8924a]/40 bg-[#122b24]/95 p-3.5 text-left text-[#f3ece0] shadow-2xl backdrop-blur-md">
              <p className="text-xs font-semibold tracking-wide text-[#e5c57d]">
                {WEDDING_DATA.music.title}
              </p>
              <p className="mt-0.5 text-xs text-[#d6cab3]">
                {WEDDING_DATA.music.subtitle}
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#b8924a]/20 pt-2.5">
                <button
                  type="button"
                  onClick={handleToggleMusic}
                  className="rounded-lg bg-[#245244] px-3 py-1.5 text-xs font-medium text-[#f5efe4] transition hover:bg-[#2d6655]"
                >
                  {isPlaying ? 'Pause Audio' : 'Play Audio'}
                </button>
                <a
                  href={WEDDING_DATA.music.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#e5c57d] underline-offset-4 hover:underline"
                >
                  YouTube
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      </>
    );
  }
);
