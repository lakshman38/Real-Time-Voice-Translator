import React, { useEffect, useState } from 'react';

function formatDuration(seconds) {
  if (!seconds || Number.isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function AudioPlayer({ src }) {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    setDuration(0);
  }, [src]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Translated audio</span>
        <span>{formatDuration(duration)}</span>
      </div>
      <audio
        key={src || 'empty-audio'}
        src={src || undefined}
        controls
        autoPlay
        className="w-full"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
      />
    </div>
  );
}
