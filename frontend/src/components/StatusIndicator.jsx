import React from 'react';
import { CONNECTION_STATUS } from '../services/websocketManager';

export default function StatusIndicator({ status }) {
  const isConnected = status === CONNECTION_STATUS.CONNECTED;
  const isReconnecting = status === CONNECTION_STATUS.RECONNECTING || status === CONNECTION_STATUS.CONNECTING;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs text-slate-200">
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          isConnected ? 'bg-emerald-400' : isReconnecting ? 'animate-pulse bg-amber-400' : 'bg-slate-500'
        }`}
      />
      <span>{isConnected ? 'Connected' : isReconnecting ? 'Reconnecting' : 'Disconnected'}</span>
    </div>
  );
}
