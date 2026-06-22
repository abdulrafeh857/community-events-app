import { CATEGORY_VALUES, type Category } from '@/models/category';

/** Returns true when the value is a supported event category. */
export function isValidCategory(value: string): value is Category {
  return (CATEGORY_VALUES as readonly string[]).includes(value);
}
