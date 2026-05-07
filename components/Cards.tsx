"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { Track, getArtwork } from "@/lib/music";

interface SongCardProps {
  track: Track;
  onPlay: (track: Track) => void;
}

export function SongCard({ track, onPlay }: SongCardProps) {
  const imageUrl = getArtwork(track);

  return (
    <div 
      className="group bg-spotify-card p-4 rounded-lg card-transition hover:bg-spotify-card-hover cursor-pointer relative"
      onClick={() => onPlay(track)}
    >
      <div className="relative aspect-square mb-4 overflow-hidden rounded-md shadow-lg">
        <img 
          src={imageUrl} 
          alt={track.title} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <button 
          suppressHydrationWarning
          className="absolute bottom-2 right-2 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <Play className="w-6 h-6 text-black fill-current" />
        </button>
      </div>
      <h3 className="font-bold text-white mb-1 line-clamp-1">{track.title}</h3>
      <p className="text-spotify-text-secondary text-sm line-clamp-2">{track.user.name}</p>
    </div>
  );
}

interface ArtistCardProps {
  name: string;
  image: string;
}

export function ArtistCard({ name, image }: ArtistCardProps) {
  return (
    <div className="group bg-spotify-card p-4 rounded-lg card-transition hover:bg-spotify-card-hover cursor-pointer text-center">
      <div className="relative aspect-square mb-4 overflow-hidden rounded-full shadow-lg mx-auto">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <h3 className="font-bold text-white mb-1 line-clamp-1">{name}</h3>
      <p className="text-spotify-text-secondary text-sm">Artist</p>
    </div>
  );
}
