#!/usr/bin/env node
/**
 * Generate a Sprout illustration through Gemini, Grok, or Muse.
 *
 *   node scripts/generate-illustration.mjs --prompt "..." --out .tmp/illustrations/hero.png
 *   node scripts/generate-illustration.mjs --provider gemini --aspect 4:3 --prompt "..."
 *
 * Keys are read from the environment only:
 *   GEMINI_API_KEY, XAI_API_KEY, MODEL_API_KEY or MUSE_API_KEY
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const GEMINI_MODELS = [
  'gemini-3-pro-image',
  'gemini-3.1-flash-image',
  'gemini-2.5-flash-image',
];

function arg(name, fallback = '') {
  const index = process.argv.indexOf(`--${name}`);
  if (index === -1) return fallback;
  return process.argv[index + 1] ?? fallback;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function pickProvider(requested) {
  if (requested && requested !== 'auto') return requested;
  if (process.env.GEMINI_API_KEY) return 'gemini';
  if (process.env.XAI_API_KEY) return 'grok';
  if (process.env.MODEL_API_KEY || process.env.MUSE_API_KEY) return 'muse';
  fail('No image API key found. Set GEMINI_API_KEY, XAI_API_KEY, or MODEL_API_KEY.');
}

async function saveImage(outPath, bytes) {
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, bytes);
  console.log(outPath);
}

async function generateGemini(prompt, aspect) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) fail('GEMINI_API_KEY is not set.');

  let lastError = 'Gemini image generation failed.';
  for (const model of GEMINI_MODELS) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseModalities: ['TEXT', 'IMAGE'],
            imageConfig: { aspectRatio: aspect },
          },
        }),
      },
    );
    const payload = await response.json();
    if (!response.ok) {
      lastError = `${model}: ${payload.error?.message || response.status}`;
      console.error(lastError);
      continue;
    }
    const parts = payload.candidates?.[0]?.content?.parts ?? [];
    const image = parts.find((part) => part.inlineData?.data);
    if (!image) {
      lastError = `${model}: response contained no image.`;
      continue;
    }
    console.error(`provider=gemini model=${model}`);
    return Buffer.from(image.inlineData.data, 'base64');
  }
  fail(lastError);
}

async function generateGrok(prompt, aspect) {
  const key = process.env.XAI_API_KEY;
  if (!key) fail('XAI_API_KEY is not set.');
  const response = await fetch('https://api.grok.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: 'grok-imagine-image-2.0',
      prompt,
      aspect_ratio: aspect,
      response_format: 'b64_json',
    }),
  });
  const payload = await response.json();
  if (!response.ok) fail(payload.error?.message || `Grok image generation failed: ${response.status}`);
  const b64 = payload.data?.[0]?.b64_json;
  if (b64) {
    console.error('provider=grok model=grok-imagine-image-2.0');
    return Buffer.from(b64, 'base64');
  }
  const url = payload.data?.[0]?.url;
  if (!url) fail('Grok response contained no image.');
  const image = await fetch(url);
  if (!image.ok) fail(`Could not download Grok image: ${image.status}`);
  console.error('provider=grok model=grok-imagine-image-2.0');
  return Buffer.from(await image.arrayBuffer());
}

async function generateMuse(prompt, aspect) {
  const key = process.env.MODEL_API_KEY || process.env.MUSE_API_KEY;
  if (!key) fail('MODEL_API_KEY or MUSE_API_KEY is not set.');
  const size = aspect === '1:1' ? '1024x1024' : aspect === '16:9' ? '1280x720' : aspect === '3:4' ? '960x1280' : '1280x960';
  const response = await fetch('https://api.meta.ai/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: 'muse-image-2.0',
      prompt,
      size,
      output_format: 'png',
    }),
  });
  const payload = await response.json();
  if (!response.ok) fail(payload.error?.message || `Muse image generation failed: ${response.status}`);
  const b64 = payload.data?.[0]?.b64_json;
  if (!b64) fail('Muse response contained no image.');
  console.error('provider=muse model=muse-image-2.0');
  return Buffer.from(b64, 'base64');
}

const prompt = arg('prompt');
const out = resolve(arg('out', '.tmp/illustrations/sprout.png'));
const aspect = arg('aspect', '4:3');
const provider = pickProvider(arg('provider', 'auto'));

if (!prompt) fail('Pass --prompt with a detailed illustration description.');

const bytes =
  provider === 'gemini' ? await generateGemini(prompt, aspect)
  : provider === 'grok' ? await generateGrok(prompt, aspect)
  : provider === 'muse' ? await generateMuse(prompt, aspect)
  : fail(`Unknown provider: ${provider}`);

await saveImage(out, bytes);
