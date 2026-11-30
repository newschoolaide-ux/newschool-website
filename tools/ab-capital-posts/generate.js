#!/usr/bin/env node
// Génère le carrousel (PNG 1080x1350) et la vidéo verticale (MP4 1080x1920, 15 s)
// d'un post AB Capital à partir d'un fichier JSON de données du jour.
//
// Usage : node tools/ab-capital-posts/generate.js donnees.json dossier_sortie
// Voir exemple.json pour le format.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

(async () => {
  const [, , dataPath, outDir] = process.argv;
  if (!dataPath || !outDir) {
    console.error('Usage : node generate.js donnees.json dossier_sortie');
    process.exit(1);
  }
  const D = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  fs.mkdirSync(outDir, { recursive: true });
  const tpl = 'file://' + path.join(__dirname, 'template.html');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(tpl);
  await page.evaluate(() => document.fonts.ready);

  // Carrousel
  const n = await page.evaluate((D) => window.renderSlide(D, 0), D);
  for (let i = 0; i < n; i++) {
    await page.evaluate(([D, i]) => window.renderSlide(D, i), [D, i]);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#stage').screenshot({ path: path.join(outDir, `carrousel-${i + 1}.png`) });
  }
  console.log(`Carrousel : ${n} slides`);

  // Vidéo
  if (D.video !== false) {
    const fps = 30;
    const dur = await page.evaluate(() => window.VIDEO_DURATION);
    const framesDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'abc-frames-'));
    const total = Math.round(dur * fps);
    for (let f = 0; f < total; f++) {
      await page.evaluate(([D, t]) => window.renderVideo(D, t), [D, f / fps]);
      await page.locator('#stage').screenshot({ path: path.join(framesDir, `f${String(f).padStart(4, '0')}.png`) });
    }
    const out = path.join(outDir, 'video.mp4');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(framesDir, 'f%04d.png'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', out]);
    fs.rmSync(framesDir, { recursive: true, force: true });
    // Image de couverture pour TikTok / Reels (moment du compteur)
    await page.evaluate(([D]) => window.renderVideo(D, 7.5), [D]);
    await page.locator('#stage').screenshot({ path: path.join(outDir, 'couverture-video.png') });
    console.log(`Vidéo : ${out} (${dur} s)`);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
