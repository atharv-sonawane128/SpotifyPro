import { NextRequest, NextResponse } from 'next/server';

const APP_NAME = "SPOTIFY_PRO";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const endpoint = searchParams.get('endpoint') || 'tracks/trending';
  const query = searchParams.get('query') || '';

  try {
    // 1. Get healthy Audius nodes
    const hostRes = await fetch("https://api.audius.co", {
      headers: { 'User-Agent': 'SpotifyPro/1.0' }
    });
    const hostData = await hostRes.json();
    const hosts = hostData.data;
    
    // 2. Try mirrors until one works
    for (const host of hosts.slice(0, 3)) { // Try top 3 healthy nodes
      try {
        let url = `${host}/v1/${endpoint}?app_name=${APP_NAME}`;
        if (query) {
          url += `&query=${encodeURIComponent(query)}`;
        }

        const res = await fetch(url, {
          headers: { 'User-Agent': 'SpotifyPro/1.0' },
          next: { revalidate: 600 } // Cache for 10 mins
        });
        
        if (res.ok) {
          const data = await res.json();
          // Add the host to the response so the client knows where to stream from
          return NextResponse.json({ ...data, host });
        }
      } catch (e) {
        console.error(`Host ${host} failed:`, e);
        continue;
      }
    }
  } catch (error) {
    console.error("Failed to fetch Audius hosts:", error);
  }

  return NextResponse.json({ error: "Failed to fetch from Audius mirrors" }, { status: 500 });
}
