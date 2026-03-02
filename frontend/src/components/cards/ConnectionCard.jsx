import React from 'react';
import LanguageSelector from '../LanguageSelector';
import StatusIndicator from '../StatusIndicator';
import UploadAudioButton from '../UploadAudioButton';

export default function ConnectionCard({
  connectionStatus,
  targetLanguage,
  setTargetLanguage,
  isRecording,
  loading,
  onStartRecording,
  onStopRecording,
  onUpload
}) {
  const isBusy = loading;

  return (
    <section className="glass-card p-6">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Connection</h2>
          <p className="text-sm text-slate-400">Persistent socket initialized once at app load.</p>
        </div>
        <StatusIndicator status={connectionStatus} />
      </div>

      <div className="space-y-4">
        <LanguageSelector value={targetLanguage} onChange={setTargetLanguage} disabled={isBusy} />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={isRecording ? onStopRecording : onStartRecording}
            disabled={isBusy}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition ${
              isRecording ? 'bg-rose-500 hover:bg-rose-400' : 'bg-accent hover:bg-blue-400'
            } disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {isRecording ? 'Stop & Send' : 'Start Recording'}
          </button>

          <UploadAudioButton onFile={onUpload} disabled={isBusy} />
        </div>

        {loading && (
          <div className="rounded-xl border border-blue-500/40 bg-blue-500/10 px-3 py-2 text-sm text-blue-200">
            Processing audio… transcript, translation and TTS are being generated.
          </div>
        )}
      </div>
    </section>
  );
}
