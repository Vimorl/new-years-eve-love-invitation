import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer({ startSignal, onStartReady }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    onStartReady?.(() => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.play().then(() => setPlaying(true)).catch(() => setMissing(true));
    });
  }, [onStartReady]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !startSignal) return;
    if (playing) { audio.pause(); setPlaying(false); return; }
    try { await audio.play(); setPlaying(true); setMissing(false); }
    catch { setMissing(true); setPlaying(false); }
  }
  function toggleMute() {
    const next = !muted; setMuted(next);
    if (audioRef.current) audioRef.current.muted = next;
  }

  return <>
    <audio ref={audioRef} src="/audio/romantic-instrumental.mp3" loop preload="none"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => setMissing(true)} />
    {startSignal && <div className="music-control" aria-label="Background music controls">
      <button onClick={togglePlay} title={playing ? "Pause music" : "Play music"} aria-label={playing ? "Pause music" : "Play music"}>
        {playing ? <Pause size={17} /> : <Play size={17} />}
      </button>
      <span className={`music-bars ${playing ? "is-playing" : ""}`}><i/><i/><i/><i/></span>
      <button onClick={toggleMute} title={muted ? "Unmute" : "Mute"} aria-label={muted ? "Unmute" : "Mute"}>
        {muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}
      </button>
    </div>}
    {missing && startSignal && <span className="music-note">Add romantic-instrumental.mp3 to public/audio to enable music.</span>}
  </>;
}
