import React from 'react';
import { TARGET_LANGUAGES } from '../constants';

export default function LanguageSelector({ value, onChange, disabled }) {
  return (
    <div className="space-y-2">
      <label className="text-xs uppercase tracking-[0.14em] text-slate-400">Target language</label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none ring-accent focus:ring-1 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {TARGET_LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name}
          </option>
        ))}
      </select>
    </div>
  );
}
