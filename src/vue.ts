import { computed, toValue, type MaybeRefOrGetter, type ComputedRef } from 'vue';
import { getInnerRadius, type InnerRadiusOptions } from './core';

/**
 * Vue composable: a computed inner radius that tracks its reactive inputs.
 *
 * @example
 *   const radius = ref(16);
 *   const r = useInnerRadius(radius, 8); // ComputedRef<number>
 */
export function useInnerRadius(
  radius: MaybeRefOrGetter<number>,
  padding: MaybeRefOrGetter<number>,
  opts?: InnerRadiusOptions,
): ComputedRef<number> {
  return computed(() => getInnerRadius(toValue(radius), toValue(padding), opts));
}
