// Langkah setelah `astro build` untuk Cloudflare Pages (situs publik saja).
// Editor (/edit), Sveltia (/admin), dan katalog QA (/dev) tetap di Netlify: halaman itu butuh
// Netlify Function & OAuth Netlify, jadi dibuang dari dist supaya tidak tampil rusak di Cloudflare.
// Header disalin dari netlify.toml ke format _headers Cloudflare.
import { existsSync, rmSync, writeFileSync } from 'node:fs';

const DIST = 'dist';
for (const dir of ['edit', 'admin', 'dev']) {
  const p = `${DIST}/${dir}`;
  if (existsSync(p)) {
    rmSync(p, { recursive: true, force: true });
    console.log(`[cf] buang ${p}`);
  }
}

writeFileSync(
  `${DIST}/_headers`,
  `/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/uploads/*
  Cache-Control: public, max-age=2592000, stale-while-revalidate=86400

/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`,
);
console.log('[cf] tulis dist/_headers');
