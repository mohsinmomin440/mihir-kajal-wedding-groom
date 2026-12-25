import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Keeps the background song going until the guest turns it off:
 * - buffers the song while the opener is still showing
 * - resumes after a blocked play, a phone call / screen lock, or a dropped connection
 */
export function useBackgroundMusic(audioRef: RefObject<HTMLAudioElement | null>) {
  const [musicPlaying, setMusicPlaying] = useState(false);
  // What the guest asked for, as opposed to what the browser is doing right now
  const wantedRef = useRef(false);

  const resume = useCallback(() => {
    const audio = audioRef.current;
    if (audio && wantedRef.current && audio.paused) {
      audio.play().catch(() => {}); // still blocked: the next tap or return to the page retries
    }
  }, [audioRef]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let retryTimer = 0;
    let retryDelay = 2000;
    let lastTime = 0;

    // Let the page itself load first, then buffer the song
    const buffer = () => {
      if (audio.preload !== 'auto') {
        audio.preload = 'auto';
        if (audio.networkState !== HTMLMediaElement.NETWORK_LOADING && audio.paused) audio.load();
      }
    };

    // After a network error the element is dead until reloaded; continue from the same spot
    const recover = () => {
      window.clearTimeout(retryTimer);
      if (!audio.error) {
        resume();
        return;
      }
      const at = lastTime;
      audio.load();
      if (at > 0) {
        audio.addEventListener('loadedmetadata', () => { audio.currentTime = at; }, { once: true });
      }
      resume();
    };
    const onError = () => {
      window.clearTimeout(retryTimer);
      retryTimer = window.setTimeout(recover, retryDelay);
      retryDelay = Math.min(retryDelay * 2, 30000);
    };
    const onTimeUpdate = () => {
      if (audio.currentTime > 0) lastTime = audio.currentTime;
      retryDelay = 2000;
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') resume();
    };

    if (document.readyState === 'complete') buffer();
    else window.addEventListener('load', buffer, { once: true });

    audio.addEventListener('error', onError);
    audio.addEventListener('timeupdate', onTimeUpdate);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', resume);
    window.addEventListener('online', recover);
    // 'click' runs after the music button's own handler, so a pause there is respected
    window.addEventListener('click', resume);

    return () => {
      window.clearTimeout(retryTimer);
      window.removeEventListener('load', buffer);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', resume);
      window.removeEventListener('online', recover);
      window.removeEventListener('click', resume);
    };
  }, [audioRef, resume]);

  const startMusic = useCallback(() => {
    wantedRef.current = true;
    setMusicPlaying(true);
    resume();
  }, [resume]);

  const toggleMusic = useCallback(() => {
    if (wantedRef.current) {
      wantedRef.current = false;
      setMusicPlaying(false);
      audioRef.current?.pause();
    } else {
      startMusic();
    }
  }, [audioRef, startMusic]);

  return { musicPlaying, startMusic, toggleMusic };
}
