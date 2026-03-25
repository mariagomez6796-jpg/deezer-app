export async function searchArtist(name: string) {
  try {
    const res = await fetch(`http://127.0.0.1:3001/artist?name=${name}`);

    if (!res.ok) throw new Error("Error");

    const data = await res.json();

    // 🔥 MAPEO AQUÍ
    return data.map((track: any) => ({
      id: track.id,
      title: track.title,
      artist: track.artist,
      album: track.album,
      duration: track.duration,
      preview: track.preview,
      albumCover: track.cover, // 👈 CLAVE
    }));

  } catch (error) {
    console.error(error);
    return [];
  }
}