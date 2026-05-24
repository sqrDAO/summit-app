import { le_son_phong_keynote } from '@/data/keynoteSpeeches';
import KeynoteSpeechDisplay from '@/components/led/KeynoteSpeechDisplay';

export default function KeynotePage() {
  return <KeynoteSpeechDisplay speech={le_son_phong_keynote} />;
}
