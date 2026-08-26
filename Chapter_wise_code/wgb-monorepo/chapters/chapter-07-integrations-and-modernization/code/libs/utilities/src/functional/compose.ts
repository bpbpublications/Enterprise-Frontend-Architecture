/**
 * Small, dependency-free functional helpers. Chapter 5 covers functional
 * programming concepts (pure functions, composition, immutability) as
 * architectural tools, not academic exercises - these two functions are
 * used for real in Chapter 9's transaction-filtering pipeline, where
 * composing three small pure functions reads better than one large
 * function with three responsibilities.
 */

type UnaryFn<A, B> = (a: A) => B;

/** Left-to-right composition: pipe(f, g, h)(x) === h(g(f(x))). */
export function pipe<A, B>(f1: UnaryFn<A, B>): UnaryFn<A, B>;
export function pipe<A, B, C>(f1: UnaryFn<A, B>, f2: UnaryFn<B, C>): UnaryFn<A, C>;
export function pipe<A, B, C, D>(
  f1: UnaryFn<A, B>,
  f2: UnaryFn<B, C>,
  f3: UnaryFn<C, D>,
): UnaryFn<A, D>;
export function pipe(...fns: UnaryFn<unknown, unknown>[]): UnaryFn<unknown, unknown> {
  return (input) => fns.reduce((value, fn) => fn(value), input);
}

/** Groups an array into a Record keyed by `keyFn(item)`, without mutating the input. */
export function groupBy<T, K extends string | number>(
  items: readonly T[],
  keyFn: (item: T) => K,
): Record<K, T[]> {
  return items.reduce(
    (groups, item) => {
      const key = keyFn(item);
      groups[key] = [...(groups[key] ?? []), item];
      return groups;
    },
    {} as Record<K, T[]>,
  );
}
