import { ho_ky_minh_keynote } from '@/data/keynoteSpeeches';
import KeynoteSpeechDisplay from '@/components/led/KeynoteSpeechDisplay';

export default function KeynotePage() {
  return <KeynoteSpeechDisplay speech={ho_ky_minh_keynote} />;
}
