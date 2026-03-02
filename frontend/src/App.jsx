import React from 'react';
import { useTranslator } from './context/TranslatorContext';
import ConnectionCard from './components/cards/ConnectionCard';
import ResultsCard from './components/cards/ResultsCard';

export default function App() {
  const {
    loading,
    error,
    targetLanguage,
    setTargetLanguage,
    detectedLanguage,
    transcript,
    translatedText,
    translatedAudioSrc,
    uploadAudioFile,
    connectionStatus,
    isRecording,
    startRecording,
    stopRecording
  } = useTranslator();

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-5 py-8 sm:px-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-300">
            Production Voice Translator
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Realtime Voice Translation</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Record once or upload audio. Transcript, translation and translated audio update automatically.
          </p>
        </div>
      </header>

      <main className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ConnectionCard
          connectionStatus={connectionStatus}
          targetLanguage={targetLanguage}
          setTargetLanguage={setTargetLanguage}
          isRecording={isRecording}
          loading={loading}
          onStartRecording={startRecording}
          onStopRecording={stopRecording}
          onUpload={uploadAudioFile}
        />

        <ResultsCard
          detectedLanguage={detectedLanguage}
          transcript={transcript}
          translatedText={translatedText}
          translatedAudioSrc={translatedAudioSrc}
        />
      </main>

      {error && (
        <div className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}
    </div>
  );
}
