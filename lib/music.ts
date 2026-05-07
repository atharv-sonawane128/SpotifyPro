// Using our local Next.js proxy to call Audius nodes
const BASE_URL = "/api/music";

export interface Track {
  id: string;
  title: string;
  user: {
    name: string;
    handle: string;
    artwork?: {
      "150x150": string;
      "480x480": string;
      "1000x1000": string;
    };
  };
  artwork: {
    "150x150": string;
    "480x480": string;
    "1000x1000": string;
  };
  description: string;
  genre: string;
  mood: string;
  release_date: string;
  duration: number;
  host?: string; // The host that served the data, used for streaming
}

export const getTrendingTracks = async () => {
  try {
    const res = await fetch(`${BASE_URL}?endpoint=tracks/trending`);
    const json = await res.json();
    if (json.error) throw new Error(json.error);
    // Audius trending returns { data: [...], host: "..." }
    return json.data.map((track: any) => ({ ...track, host: json.host })) as Track[];
  } catch (error) {
    console.error("Error fetching trending tracks:", error);
    return [];
  }
};

export const searchTracks = async (query: string) => {
  try {
    const res = await fetch(`${BASE_URL}?endpoint=tracks/search&query=${encodeURIComponent(query)}`);
    const json = await res.json();
    if (json.error) throw new Error(json.error);
    return json.data.map((track: any) => ({ ...track, host: json.host })) as Track[];
  } catch (error) {
    console.error("Error searching tracks:", error);
    return [];
  }
};

export const getStreamUrl = (track: Track) => {
  if (track.host) {
    return `${track.host}/v1/tracks/${track.id}/stream?app_name=SPOTIFY_PRO`;
  }
  return "";
};

export const getArtwork = (track: Track) => {
  return track.artwork["480x480"] || track.user.artwork?.["480x480"] || "/placeholder.png";
};
