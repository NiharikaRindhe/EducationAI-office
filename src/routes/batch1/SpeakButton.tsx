import React from 'react';
import { Volume2 } from 'lucide-react';
import { PRESS } from './ui';
import { canSpeak, setSound, speak, useSound } from './voice';

/** "Say it to me." Pressing it also turns the sound back on: a child who
 *  presses a speaker wants to hear something. */
export const SpeakButton: React.FC<{ text: string; size?: number }> = ({ text, size = 52 }) => {
  const sound = useSound();
  if (!canSpeak()) return null;
  return (
    <button
      type="button"
      onClick={() => { if (!sound) setSound(true); speak(text); }}
      aria-label="Read the question aloud"
      title="Read aloud"
      className={`inline-flex items-center justify-center shrink-0 rounded-full text-white ${PRESS}`}
      style={{ width: size, height: size, background: 'linear-gradient(180deg,#4FC3FF,#1CA5F1)', boxShadow: '0 4px 0 #0E86CC' }}
    >
      <Volume2 size={Math.round(size * 0.48)} strokeWidth={2.6} />
    </button>
  );
};
