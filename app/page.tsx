"use client";

import { useEffect, useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Player from "@/components/Player";
import { SongCard, ArtistCard } from "@/components/Cards";
import { getTrendingTracks, searchTracks, Track } from "@/lib/music";
import { motion } from "framer-motion";

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = useCallback(async (query: string = "") => {
    setLoading(true);
    try {
      let fetchedTracks: Track[];
      if (query) {
        fetchedTracks = await searchTracks(query);
      } else {
        fetchedTracks = await getTrendingTracks();
      }
      setTracks(fetchedTracks);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    fetchData(query);
  };

  const popularArtists = [
    { name: "Pritam", image: "https://arjsingh.com/wp-content/uploads/2023/02/Pritam-1.jpg" },
    { name: "A.R. Rahman", image: "https://m.media-amazon.com/images/M/MV5BMTY4OTAxMjkxN15BMl5BanBnXkFtZTcwMDQwMTM0MQ@@._V1_.jpg" },
    { name: "Arijit Singh", image: "https://i.scdn.co/image/ab6761610000e5eb0261696c522f73016022639d" },
    { name: "Sachin-Jigar", image: "https://i.scdn.co/image/ab6761610000e5eb9816f731cc9551d533b6b668" },
    { name: "Vishal-Shekhar", image: "https://i.scdn.co/image/ab6761610000e5eb5121e7d0f970e599b450702d" },
    { name: "Atif Aslam", image: "https://i.scdn.co/image/ab6761610000e5eb97063428807d88c227376c66" },
  ];

  const categories = [
    { title: "Podcasts", color: "from-orange-500 to-orange-700", icon: "🎙️" },
    { title: "Made For You", color: "from-blue-500 to-blue-700", icon: "✨" },
    { title: "Charts", color: "from-purple-500 to-purple-700", icon: "📊" },
    { title: "New Releases", color: "from-pink-500 to-pink-700", icon: "🎵" },
    { title: "Discover", color: "from-indigo-500 to-indigo-700", icon: "🔍" },
    { title: "Live Events", color: "from-red-500 to-red-700", icon: "🎸" },
    { title: "Bollyood", color: "from-yellow-500 to-yellow-700", icon: "💃" },
    { title: "Indie", color: "from-green-500 to-green-700", icon: "🎸" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar onSearch={handleSearch} />
      
      <main className="pt-24 pb-32 px-8 max-w-[1400px] mx-auto">
        {/* Results / Trending Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold hover:underline cursor-pointer">
              {searchQuery ? `Results for "${searchQuery}"` : "Trending songs"}
            </h2>
            {!searchQuery && <button suppressHydrationWarning className="text-sm font-bold text-spotify-text-secondary hover:underline transition-all">Show all</button>}
          </div>
          
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-spotify-card p-4 rounded-lg animate-pulse">
                  <div className="aspect-square bg-zinc-800 rounded-md mb-4"></div>
                  <div className="h-4 bg-zinc-800 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-zinc-800 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : tracks.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {tracks.map((track, idx) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <SongCard 
                    track={track} 
                    onPlay={(t) => setCurrentTrack(t)} 
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-spotify-text-secondary">
              <p className="text-xl">No songs found for "{searchQuery}"</p>
              <p className="text-sm mt-2">Try searching for something else.</p>
            </div>
          )}
        </section>

        {/* Popular Artists Section */}
        {!searchQuery && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold hover:underline cursor-pointer">Popular artists</h2>
              <button suppressHydrationWarning className="text-sm font-bold text-spotify-text-secondary hover:underline transition-all">Show all</button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {popularArtists.map((artist, idx) => (
                <motion.div
                  key={artist.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 + 0.3 }}
                >
                  <ArtistCard 
                    name={artist.name} 
                    image={artist.image} 
                  />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Browse All Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Browse all</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 + 0.5 }}
                className={`bg-gradient-to-br ${cat.color} p-4 rounded-xl aspect-square relative overflow-hidden cursor-pointer hover:scale-[1.03] transition-all shadow-xl group`}
              >
                <h3 className="text-2xl font-bold group-hover:underline">{cat.title}</h3>
                <span className="absolute bottom-2 right-2 text-6xl opacity-20 group-hover:opacity-40 transition-opacity transform group-hover:scale-110 group-hover:-rotate-12">
                  {cat.icon}
                </span>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rotate-[25deg] rounded-lg"></div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Player currentTrack={currentTrack} />
    </div>
  );
}
