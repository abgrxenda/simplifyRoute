/** One step of a hiking route. */
export type Direction = "N" | "S" | "E" | "W";

/**
 * Directions that cancel each other: a step followed directly by its opposite
 * means you walked there and came straight back.
 * A Map is used (not a plain object) so inherited names like "toString" can
 * never be mistaken for a direction.
 */
const OPPOSITE: ReadonlyMap<string, Direction> = new Map<string, Direction>([
  ["N", "S"],
  ["S", "N"],
  ["E", "W"],
  ["W", "E"],
]);

/**
 * Simplifies a hiking route by cancelling adjacent opposite steps.
 *
 * Whenever two neighbouring steps go in opposite directions ("N" next to "S",
 * or "E" next to "W"), they cancel out. Cancelling can bring two new steps
 * next to each other, so it repeats until no cancelling pair is left.
 *
 * It is done in one pass with a stack: each step either cancels the step on
 * top of the stack or is pushed onto it. The stack at the end is the
 * simplified route, in order.
 *
 * Rules:
 * - Steps are compared exactly, so only uppercase "N", "S", "E" and "W" cancel.
 * - Any other value (possible when the input comes from untyped code) is not a
 *   direction: it never cancels and is kept as is.
 * - The input array is not changed. A new array is returned.
 *
 * Time: O(n) for a route of n steps. Extra space: O(n).
 *
 * @param route - The steps of the route.
 * @returns The simplified route, in the original order. Empty if every step
 *   cancelled.
 *
 * @example
 * ```ts
 * simplifyRoute(["N", "E", "W", "S", "W"]);       // ["W"]
 * simplifyRoute(["N", "N", "S", "E", "W", "W"]);  // ["N", "W"]
 * simplifyRoute(["N", "E", "W", "S"]);            // []
 * simplifyRoute(["N", "E", "S", "W"]);            // ["N", "E", "S", "W"]
 * ```
 */
function simplifyRoute(route: readonly Direction[]): Direction[] {
  const kept: Direction[] = [];

  for (const step of route) {
    const opposite = OPPOSITE.get(step);

    if (opposite !== undefined && kept.length > 0 && kept[kept.length - 1] === opposite) {
      kept.pop();
    } else {
      kept.push(step);
    }
  }

  return kept;
}
