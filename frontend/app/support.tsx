import { Screen, T } from '@/src/components/ui';
import { SupportCard } from '@/src/components/support-card';
export default function Support() { return <Screen id="support" title="A little support" subtitle="Reach a real person" back><SupportCard /><T id="support-friend-note">If it feels possible, reach out to someone you trust and let them know what you need. You deserve care.</T></Screen>; }