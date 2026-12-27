import React, { useEffect, useState } from 'react';
import { Music4 } from 'lucide-react';

// Needs the backend and Spotify keys, so it is off unless VITE_SHOW_PLAYLIST=true
const enabled = import.meta.env.VITE_SHOW_PLAYLIST === 'true';

const SpotifyPlaylist = () => {
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    fetch('/api/spotify/playlist')
      .then((res) => (res.ok ? res.json() : null))
      .then(setPlaylist)
      .catch(() => setPlaylist(null));
  }, []);

  if (!playlist) return null;

  return (
    <div className="md:col-span-2">
      <h3 className="mb-4 font-display text-lg font-bold text-neon-magenta">Coding playlist: {playlist.name}</h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {playlist.tracks.map((track) => (
          <li key={`${track.name}-${track.artist}`} className="flex items-center gap-3">
            <Music4 size={16} className="shrink-0 text-neon-magenta" aria-hidden="true" />
            <span>
              {track.name} <span className="text-slate-400">by {track.artist}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpotifyPlaylist;
