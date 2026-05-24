import { sessions } from '@/data/sessions';
import { debates } from '@/data/debates';
import LedController from '@/components/led/LedController';

export default function LedPage() {
  const panelSessions = sessions.filter(
    (s) => s.type === 'panel' && !s.id.startsWith('davas-'),
  );
  const showcaseSessions = sessions.filter(
    (s) => s.type === 'showcase',
  );
  const qaSessions = sessions.filter(
    (s) => s.type === 'panel' && !s.id.startsWith('davas-'),
  );

  return (
    <LedController
      panelSessions={panelSessions}
      showcaseSessions={showcaseSessions}
      qaSessions={qaSessions}
      debates={debates}
    />
  );
}
