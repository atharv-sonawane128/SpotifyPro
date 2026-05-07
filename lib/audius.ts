const APP_NAME = "SPOTIFY_PRO";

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
}

export const getAudiusHost = async () => {
  try {
    const res = await fetch("https://api.audius.co");
    const json = await res.json();
    return json.data[0]; // Return the first healthy node
  } catch (error) {
    console.error("Error fetching Audius host:", error);
    return "https://audius-dp.winoncd.com"; // Fallback node
  }
};

export const getTrendingTracks = async () => {
  const host = await getAudiusHost();
  const res = await fetch(`${host}/v1/tracks/trending?app_name=${APP_NAME}`);
  const json = await res.json();
  return json.data as Track[];
};

export const searchTracks = async (query: string) => {
  const host = await getAudiusHost();
  const res = await fetch(`${host}/v1/tracks/search?query=${query}&app_name=${APP_NAME}`);
  const json = await res.json();
  return json.data as Track[];
};

export const getStreamUrl = (trackId: string, host: string) => {
  return `${host}/v1/tracks/${trackId}/stream?app_name=${APP_NAME}`;
};
