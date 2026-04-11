export async function searchArtist(name: string) {
  try {
     // Se hace la petición al backend enviando el nombre del artista
    const res = await fetch(`http://127.0.0.1:3001/artist?name=${name}`);

    if (!res.ok) throw new Error("Error");
// Se convierte la respuesta a formato JSON
    const data = await res.json();
 //adaptarlos al formato que usa el frontend
    // 🔥 MAPEO AQUÍ
    return data.map((track: any) => ({
      id: track.id,
      title: track.title,
      artist: track.artist,
      album: track.album,
      duration: track.duration,
      preview: track.preview,
      albumCover: track.cover, // CLAVE
    }));

  } catch (error) {
    console.error(error);
    return [];
  }
}