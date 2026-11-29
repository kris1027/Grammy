import { router } from 'expo-router';

import type { TopicId } from '../content/catalog';

/** Opens a topic on the one lesson route, `/lesson/[id]`. */
export const openTopic = (id: TopicId) => router.push({ pathname: '/lesson/[id]', params: { id } });
