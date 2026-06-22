import { useLocalSearchParams } from 'expo-router';

import { EventDetailScreen } from '@/features/event-detail/EventDetailScreen';
import { parseEventRouteParams } from '@/navigation/params';

export default function EventDetailRoute() {
  const params = useLocalSearchParams();
  const eventParams = parseEventRouteParams(params);

  if (eventParams === null) {
    return null;
  }

  return <EventDetailScreen params={eventParams} />;
}
