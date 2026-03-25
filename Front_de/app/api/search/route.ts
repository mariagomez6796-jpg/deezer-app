import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "http://backend:3001"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ error: "Query is required" }, { status: 400 })
  }

  try {
    const res = await fetch(
      `${BACKEND_URL}/artist?name=${encodeURIComponent(query)}`,
      { next: { revalidate: 60 } }
    )

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      const message =
        errorData?.error || "Error from backend when fetching artist"
      return NextResponse.json({ error: message }, { status: res.status })
    }

    const data = await res.json()

    if (!Array.isArray(data) || data.length === 0) {
      return NextResponse.json({ tracks: [] })
    }

    const tracks = data.map((track: any) => ({
      id: track.id,
      title: track.title,
      duration: track.duration,
      preview: track.preview,
      artist: track.artist,
      artistImage: track.cover,
      album: track.album,
      albumCover: track.cover,
    }))

    return NextResponse.json({ tracks })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tracks" },
      { status: 500 }
    )
  }
}
