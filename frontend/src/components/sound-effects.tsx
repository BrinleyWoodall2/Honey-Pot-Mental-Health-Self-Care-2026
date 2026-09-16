import { useEffect, useRef } from 'react';
import { useAudioPlayer } from 'expo-audio';
import { useHoney } from '../store';
export function SoundEffects() {
  const { data } = useHoney(); const player = useAudioPlayer(require('../../assets/storybook/chime.wav')); const previous = useRef(data.xp);
  useEffect(() => { if (data.settings.sound && data.xp > previous.current) void player.seekTo(0).then(() => player.play()).catch(() => {}); previous.current = data.xp; }, [data.xp, data.settings.sound, player]);
  return null;
}