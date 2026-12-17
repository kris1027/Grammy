import { router } from 'expo-router';

import type { CategoryId } from '@/features/lessons';

/** Opens a category on the one category route, `/category/[id]`. */
export const openCategory = (id: CategoryId) =>
  router.push({ pathname: '/category/[id]', params: { id } });
