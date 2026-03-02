## Voice Translator Platform (Web + Mobile)

Production-oriented voice translation platform with a persistent WebSocket architecture.

### Core flow

Record or upload audio once, then backend returns:

```json
{
  "detected_language": "",
  "transcript": "",
  "translated_text": "",
  "translated_audio": ""
}
```

Translated audio is consumed directly by both web and mobile players.

---

## Production Folder Structure

```text
backend/
  app/
    api/websocket.py
    services/
      stt_service.py
      translation_service.py
      tts_service.py
  requirements.txt
  Dockerfile

frontend/
  src/
    components/
      cards/
        ConnectionCard.jsx
        ResultsCard.jsx
      AudioPlayer.jsx
      LanguageSelector.jsx
      StatusIndicator.jsx
      UploadAudioButton.jsx
    hooks/
      useWebSocket.js
      useRecorder.js
    services/
      wsProtocol.js
    context/
      TranslatorContext.jsx
    App.jsx
    main.jsx
    index.css
  tailwind.config.js
  postcss.config.js
  vite.config.js

mobile/
  App.tsx
  app.json
  src/
    navigation/RootNavigator.tsx
    screens/HomeScreen.tsx
    context/TranslatorContext.tsx
    hooks/
      usePersistentSocket.ts
      useMicRecorder.ts
    components/
      AnimatedMicButton.tsx
      ConnectionPill.tsx
      LanguageModal.tsx
      ResultsCard.tsx
      TranslatedAudioPlayer.tsx
      Waveform.tsx
    theme/tokens.ts
```

---

## Backend Setup (FastAPI + WebSocket)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Health check: `http://localhost:8000/health`

WebSocket endpoint: `ws://localhost:8000/ws`

---

## Web Setup (React + Tailwind + Vite)

```bash
cd frontend
npm install
npm run dev
```

Vite dev proxy forwards `/ws` and `/health` to backend.

Production build:

```bash
npm run build
```

---

## Mobile Setup (Expo + TypeScript)

```bash
cd mobile
npm install
npx expo start
```

For device testing, update `WS_URL` in `mobile/src/context/TranslatorContext.tsx` to your backend LAN IP:

```ts
const WS_URL = 'ws://<YOUR_LOCAL_IP>:8000/ws';
```

---

## Deployment Guide

### Backend

1. Containerize FastAPI (`backend/Dockerfile`).
2. Run behind Nginx or cloud load balancer with WebSocket upgrade enabled.
3. Configure HTTPS and route `/ws` with sticky sessions if horizontally scaled.
4. Set environment variables for model size and default language.

### Web

1. Build with `npm run build`.
2. Deploy `frontend/dist` to CDN/static host (Vercel, Netlify, S3+CloudFront).
3. Reverse-proxy `/ws` to backend.

### Mobile

1. Configure production WebSocket endpoint.
2. Build with EAS (`eas build -p ios` / `eas build -p android`).
3. Use OTA updates for UI-only changes.

---

## Scaling Improvements

1. Queue STT/translation/TTS tasks using Redis + worker pool (Celery/RQ).
2. Cache frequent translations and TTS outputs by text+target language hash.
3. Move from per-request model loading to warmed worker processes.
4. Add request size/rate limits and user/session authentication.
5. Store observability metrics (latency, failure rates, reconnect counts) in Prometheus.

---

## Performance Best Practices

1. Keep one persistent WebSocket per client session.
2. Avoid recreating MediaRecorder/socket instances per render.
3. Revoke object URLs after replacing translated audio.
4. Use bounded reconnect backoff on unexpected socket closure.
5. Keep UI updates batched and minimal during recording/streaming.

---

## Troubleshooting

- **Port already in use (8000/5173)**: stop old processes or use alternate frontend port.
- **Socket reconnecting**: verify backend `/health` and proxy config.
- **Mobile cannot connect**: use LAN IP, not `localhost`, on physical devices.
- **No audio playback**: verify browser autoplay permission and valid `translated_audio` payload.

