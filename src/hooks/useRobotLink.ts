import { fetchMyRobotLink } from '@/services/robotLink';

import { useAsyncResource } from './useAsyncResource';

export function useRobotLink() {
  return useAsyncResource(fetchMyRobotLink, []);
}
