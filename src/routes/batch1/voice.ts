import { useCallback, useEffect, useSyncExternalStore } from 'react';

/**
 * The reading voice for Classes 1–4.
 *
 * Uses the computer's own speech engine, so it needs no internet, no account
 * and no recordings. A lab may have thirty of these running at once, so the
 * sound switch in the header is remembered on the machine and turns all of it
 * off, including anything already being said.
 */

const KEY = 'eduai_batch1_sound';
const listeners = new Set<() => void>();

export const canSpeak = (): boolean => typeof window !== 'undefined' && 'speechSynthesis' in window;

function readSound(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true; // storage blocked: sound still works, it just isn't remembered
  }
}
let soundOn = readSound();

export function setSound(on: boolean): void {
  soundOn = on;
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch { /* not remembered, still applied */ }
  if (!on) stopSpeaking();
  listeners.forEach((l) => l());
}

export function useSound(): boolean {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => soundOn);
}

/** Turns what is written on screen into what a teacher would say. */
export function toSpeech(text: string): string {
  return text
    .replace(/₹\s?([\d,]+)/g, '$1 rupees')
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/_{2,}/g, ' blank ')
    .replace(/\bcm\b/g, 'centimetres').replace(/\bmL\b/g, 'millilitres').replace(/\bkm\b/g, 'kilometres').replace(/\bkg\b/g, 'kilograms')
    .replace(/(\d+)\/(\d+)/g, '$1 by $2')
    .replace(/(\d{1,2}):00\b/g, "$1 o'clock").replace(/(\d{1,2}):(\d{2})\b/g, '$1 $2')
    .replace(/\s\+\s/g, ' plus ').replace(/\s[−–-]\s/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ')
    .replace(/=\s*\?/g, 'equals what?').replace(/=/g, ' equals ').replace(/</g, ' is less than ')
    // "LONGER" is shouted on screen for emphasis; engines spell capitals out.
    .replace(/\b[A-Z]{3,}\b/g, (w) => w.toLowerCase())
    .replace(/\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u{FE0F}|\u{200D}|[\u{2190}-\u{21FF}]|[\u{2B00}-\u{2BFF}]/gu, ' ')
    .replace(/…/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}

export function speak(text: string, onEnd?: () => void): void {
  const said = toSpeech(text);
  if (!canSpeak() || !soundOn || !said) {
    onEnd?.();
    return;
  }
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(said);
  speech.lang = 'en-IN';
  speech.rate = 0.85;
  if (onEnd) {
    speech.onend = onEnd;
    speech.onerror = onEnd;
  }
  window.speechSynthesis.speak(speech);
}

/** Reads `text` when it changes (Classes 1–2), and returns a "say it again". */
export function useReadAloud(text: string, auto: boolean): () => void {
  const sound = useSound();
  useEffect(() => {
    if (!auto || !sound || !text) return;
    // A breath, so the picture is on screen before the voice starts.
    const id = window.setTimeout(() => speak(text), 350);
    return () => { window.clearTimeout(id); stopSpeaking(); };
  }, [text, auto, sound]);
  useEffect(() => stopSpeaking, []);
  return useCallback(() => speak(text), [text]);
}
