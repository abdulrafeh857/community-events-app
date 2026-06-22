import type { Category } from '@/models/category';

/** Maps a raw API category string to the domain Category union. Implementation pending API finalization. */
export type MapCategoryApiToDomain = (value: string) => Category;
