// Runs during `npm run build` on Vercel.
// Reads VITE_FIREBASE_* environment variables and writes config.js
// so the standalone admin/index.html can load Firebase without a bundler.

import { writeFileSync } from 'fs'

const cfg = {
  apiKey:            process.env.VITE_FIREBASE_API_KEY             ?? '',
  authDomain:        process.env.VITE_FIREBASE_AUTH_DOMAIN         ?? '',
  projectId:         process.env.VITE_FIREBASE_PROJECT_ID          ?? '',
  storageBucket:     process.env.VITE_FIREBASE_STORAGE_BUCKET      ?? '',
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId:             process.env.VITE_FIREBASE_APP_ID              ?? '',
}

const missing = Object.entries(cfg).filter(([, v]) => !v).map(([k]) => k)
if (missing.length) {
  console.warn('⚠  Missing env vars:', missing.join(', '))
  console.warn('   Set them in your Vercel project → Settings → Environment Variables')
}

const js = `window.__FIREBASE_CONFIG__ = ${JSON.stringify(cfg, null, 2)};\n`
writeFileSync('config.js', js, 'utf8')
console.log('✓  admin/config.js written')
