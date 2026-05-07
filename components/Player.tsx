"use client";

import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, ListMusic, MonitorSpeaker } from "lucide-react";
import { Track, getStreamUrl, getArtwork } from "@/lib/music";
import { useState, useRef, useEffect } from "react";

interface PlayerProps {
  currentTrack: Track | null;
}

export default function Player({ currentTrack }: PlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentTrack && audioRef.current) {
      audioRef.current.src = getStreamUrl(currentTrack);
      audioRef.current.play();
      setIsPlaying(true);
    }
  }, [currentTrack]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && !isNaN(audioRef.current.duration)) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const clickedPercent = x / rect.width;
      const newTime = clickedPercent * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(clickedPercent * 100);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-black border-t border-zinc-900 px-4 flex items-center justify-between z-50">
      <audio 
        ref={audioRef} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
      />
      
      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/3">
        {currentTrack ? (
          <>
            <div className="relative w-14 h-14 rounded overflow-hidden shadow-lg">
              <img 
                src={getArtwork(currentTrack)} 
                alt={currentTrack.title} 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-bold text-white hover:underline cursor-pointer truncate">{currentTrack.title}</span>
              <span className="text-xs text-spotify-text-secondary hover:underline cursor-pointer truncate">{currentTrack.user.name}</span>
            </div>
          </>
        ) : (
          <div className="text-spotify-text-secondary text-sm">Select a song to play</div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 w-1/3 max-w-xl">
        <div className="flex items-center gap-6">
          <Shuffle className="w-5 h-5 text-spotify-text-secondary hover:text-white cursor-pointer transition-colors" />
          <SkipBack className="w-5 h-5 text-spotify-text-secondary hover:text-white fill-current cursor-pointer transition-colors" />
          <button 
            onClick={togglePlay}
            suppressHydrationWarning
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-black fill-current" />
            ) : (
              <Play className="w-5 h-5 text-black fill-current translate-x-[1px]" />
            )}
          </button>
          <SkipForward className="w-5 h-5 text-spotify-text-secondary hover:text-white fill-current cursor-pointer transition-colors" />
          <Repeat className="w-5 h-5 text-spotify-text-secondary hover:text-white cursor-pointer transition-colors" />
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-[10px] text-spotify-text-secondary w-10 text-right">
            {audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}
          </span>
          <div 
            className="flex-1 h-1 bg-zinc-800 rounded-full group cursor-pointer relative"
            onClick={handleSeek}
          >
            <div 
              className="h-full bg-white group-hover:bg-spotify-green rounded-full relative transition-all duration-100"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
          <span className="text-[10px] text-spotify-text-secondary w-10">
            {audioRef.current && !isNaN(audioRef.current.duration) ? formatTime(audioRef.current.duration) : "0:00"}
          </span>
        </div>
      </div>

      {/* Volume & Misc */}
      <div className="flex items-center gap-4 w-1/3 justify-end">
        <ListMusic className="w-5 h-5 text-spotify-text-secondary hover:text-white cursor-pointer" />
        <MonitorSpeaker className="w-5 h-5 text-spotify-text-secondary hover:text-white cursor-pointer" />
        <div className="flex items-center gap-2 w-32">
          <Volume2 className="w-5 h-5 text-spotify-text-secondary" />
          <div className="flex-1 h-1 bg-zinc-800 rounded-full group cursor-pointer relative">
            <div className="h-full bg-white group-hover:bg-spotify-green rounded-full w-2/3" />
          </div>
        </div>
      </div>
    </div>
  );
}
