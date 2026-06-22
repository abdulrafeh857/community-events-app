import { useLocalSearchParams } from 'expo-router';

import { HostScreen } from '@/features/host/HostScreen';
import { parseHostRouteParams } from '@/navigation/params';

export default function HostRoute() {
  const params = useLocalSearchParams();
  const hostParams = parseHostRouteParams(params);

  if (hostParams === null) {
    return null;
  }

  return <HostScreen params={hostParams} />;
}
