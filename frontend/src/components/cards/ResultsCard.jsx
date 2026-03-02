import React, { useEffect, useRef } from 'react';
import AudioPlayer from '../AudioPlayer';

function ValueBlock({ label, value, mutedFallback }) {
  return (
    <div className="space-y-2">
      <div className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</div>
      <div className="min-h-[82px] rounded-xl border border-slate-700 bg-slate-950/60 p-3 text-sm text-slate-100">
        {value || <span className="text-slate-500">{mutedFallback}</span>}
      </div>
    </div>
  );
}

export default function ResultsCard({ detectedLanguage, transcript, translatedText, translatedAudioSrc }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (translatedText || translatedAudioSrc) {
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [translatedAudioSrc, translatedText]);

  return (
    <section ref={cardRef} className="glass-card p-6">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Results</h2>
          <p className="text-sm text-slate-400">Transcript, translation and translated speech playback.</p>
        </div>
        <div className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
          Detected: {detectedLanguage || '—'}
        </div>
      </div>

      <div className="space-y-4">
        <ValueBlock
          label="Original transcript"
          value={transcript}
          mutedFallback="Transcript appears after recording/upload completes."
        />
        <ValueBlock
          label="Translated text"
          value={translatedText}
          mutedFallback="Translated text appears automatically."
        />
        <AudioPlayer src={translatedAudioSrc} />
      </div>
    </section>
  );
}
