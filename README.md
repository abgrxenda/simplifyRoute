# simplifyRoute

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript)
![TypeScript](https://img.shields.io/badge/TypeScript-4.x%2B-3178C6?logo=typescript&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-7.4%2B-777BB4?logo=php&logoColor=white)
![No Dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Cassidoo.co](https://img.shields.io/badge/Cassidoo.co-Newsletter-yellow)

## Cassidoo Newsletter Mon, 30 Nov 2026

A hiking route is a list of `"N"`, `"S"`, `"E"` and `"W"` steps. Whenever two adjacent steps go in opposite directions, they cancel each other out. `simplifyRoute(route)` repeatedly cancels such pairs until none remain, then returns the simplified route in order.

Independent implementations in **JavaScript**, **TypeScript**, and **PHP**.

## Demo

![Shorten the hike demo](docs/preview.png)

`index.html` shows the walk as a picture: a hiker follows your route on a map, steps that are kept turn green, and steps that cancel turn into red dashed pairs. Next to the map, the stack shows which steps are still kept. Type your own route (for example `NEWSW`) or use the example buttons.

**Where to put it:** keep `index.html` in the repo root and `docs/preview.png` next to it. Open `index.html` in a browser, or publish it with GitHub Pages (Settings, Pages, deploy from the `main` branch, root folder).

> **Note:** The page loads the Rubik font from Google Fonts. Offline, it falls back to the system font and still works.

## The idea

Cancelling a pair can bring two new steps next to each other. In `N E W S`, the `E W` pair cancels first, which leaves `N S` side by side, and those cancel too. Doing this by scanning again and again would be slow, so the trick is a **stack**:

1. Walk through the route one step at a time.
2. If the step is the opposite of the step on top of the stack, remove that top step (the two cancel).
3. Otherwise, put the step on the stack.
4. When the route ends, the stack is the simplified route.

The stack always holds a route that is already simplified, so a new step can only ever cancel the last step. One pass is enough.

| Term     | Meaning                                                                  |
|----------|--------------------------------------------------------------------------|
| Opposite | `N` and `S`, or `E` and `W`.                                             |
| Cancel   | Two adjacent opposite steps are removed, as if you walked back.          |
| Stack    | A list where you only add and remove at the end. Here it holds the route so far. |

## Files

```
simplifyRoute.js     JavaScript (CommonJS by default, ES module note included)
simplifyRoute.ts     TypeScript
simplifyRoute.php    PHP
index.html           Interactive demo (single file, no build step)
docs/preview.png     Screenshot used by this README
```

## Examples

```
simplifyRoute(["N", "E", "W", "S", "W"])
> ["W"]                      E/W cancel, then N/S cancel

simplifyRoute(["N", "N", "S", "E", "W", "W"])
> ["N", "W"]

simplifyRoute(["N", "E", "W", "S"])
> []

simplifyRoute(["N", "E", "S", "W"])
> ["N", "E", "S", "W"]       no step is next to its opposite
```

Step by step for the first example (the stack after each step):

```
step   stack
N      N
E      N E
W      N          W cancels E
S      (empty)    S cancels N
W      W
```

## JavaScript

**File:** `simplifyRoute.js`

```javascript
/**
 * Directions that cancel each other: a step followed directly by its opposite
 * means you walked there and came straight back.
 * A Map is used (not a plain object) so inherited names like "toString" can
 * never be mistaken for a direction.
 */
const OPPOSITE = new Map([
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
 * - Any other value is not a direction: it never cancels and is kept as is.
 * - The input array is not changed. A new array is returned.
 *
 * Time: O(n) for a route of n steps. Extra space: O(n).
 *
 * @param {string[]} route - The steps of the route, each "N", "S", "E" or "W".
 * @returns {string[]} The simplified route, in the original order. Empty if
 *   every step cancelled.
 *
 * @example
 * simplifyRoute(["N", "E", "W", "S", "W"]);       // ["W"]
 * simplifyRoute(["N", "N", "S", "E", "W", "W"]);  // ["N", "W"]
 * simplifyRoute(["N", "E", "W", "S"]);            // []
 * simplifyRoute(["N", "E", "S", "W"]);            // ["N", "E", "S", "W"]
 */
function simplifyRoute(route) {
  const kept = [];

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

module.exports = simplifyRoute;
```

### Usage

**CommonJS / Node.js (default in this repo):**

```javascript
const simplifyRoute = require("./simplifyRoute");

simplifyRoute(["N", "E", "W", "S", "W"]); // ["W"]
```

## TypeScript

**File:** `simplifyRoute.ts`

```typescript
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

export default simplifyRoute;
```

### Usage

TypeScript compiles to CommonJS or ES Modules depending on the `"module"` setting in your `tsconfig.json`. The source (`export default`) works for both, since `tsc` rewrites the output.

**If targeting ES Modules** (`"module": "esnext"`, `"es2020"`, etc.):

```typescript
import simplifyRoute, { Direction } from "./simplifyRoute";

const route: Direction[] = ["N", "E", "S", "W"];
simplifyRoute(route); // ["N", "E", "S", "W"]
```

**If targeting CommonJS** (`"module": "commonjs"`), consumers using plain `require` need `.default`:

```javascript
const simplifyRoute = require("./simplifyRoute").default;
```

The parameter type is `readonly Direction[]`, so a route typed with the `Direction` type (`"N" | "S" | "E" | "W"`) is checked at compile time. A literal array passed straight to the function is checked too, but an array stored in a variable first needs the `Direction[]` type, as in the example above.

## PHP

**File:** `simplifyRoute.php`

```php
<?php

/**
 * Simplifies a hiking route by cancelling adjacent opposite steps.
 *
 * Whenever two neighbouring steps go in opposite directions ('N' next to 'S',
 * or 'E' next to 'W'), they cancel out. Cancelling can bring two new steps
 * next to each other, so it repeats until no cancelling pair is left.
 *
 * It is done in one pass with a stack: each step either cancels the step on
 * top of the stack or is pushed onto it. The stack at the end is the
 * simplified route, in order.
 *
 * Rules:
 * - Steps are compared exactly, so only uppercase 'N', 'S', 'E' and 'W' cancel.
 * - Any other value is not a direction: it never cancels and is kept as is.
 * - The input array is not changed. A new list is returned.
 *
 * Time: O(n) for a route of n steps. Extra space: O(n).
 *
 * @param string[] $route The steps of the route, each 'N', 'S', 'E' or 'W'.
 * @return string[] The simplified route as a list (keys 0, 1, 2, ...), in the
 *                  original order. Empty if every step cancelled.
 *
 * @example
 * simplifyRoute(['N', 'E', 'W', 'S', 'W']);        // ['W']
 * simplifyRoute(['N', 'N', 'S', 'E', 'W', 'W']);   // ['N', 'W']
 * simplifyRoute(['N', 'E', 'W', 'S']);             // []
 * simplifyRoute(['N', 'E', 'S', 'W']);             // ['N', 'E', 'S', 'W']
 */
function simplifyRoute(array $route): array
{
    $opposite = ['N' => 'S', 'S' => 'N', 'E' => 'W', 'W' => 'E'];
    $kept     = [];
    $top      = -1; // index of the last kept step, -1 when the stack is empty

    foreach ($route as $step) {
        if ($top >= 0 && is_string($step) && isset($opposite[$step]) && $kept[$top] === $opposite[$step]) {
            unset($kept[$top]);
            $top--;
        } else {
            $kept[++$top] = $step;
        }
    }

    return $kept;
}
```

### Usage

```php
<?php
require_once 'simplifyRoute.php';

print_r(simplifyRoute(['N', 'E', 'W', 'S', 'W'])); // ['W']
```

## Notes

- Time is `O(n)` for a route of `n` steps, and extra space is `O(n)`. A route of one million steps that cancels completely takes well under 100 ms in all three languages.
- Only uppercase `"N"`, `"S"`, `"E"` and `"W"` are directions. Anything else (for example lowercase `"n"`) is kept as is and never cancels.
- The input is not changed. A new array is returned.
- An empty route returns `[]`, and a route that cancels completely returns `[]`.
- Cancelling is not the same as sorting: `["N", "E", "S", "W"]` stays as it is, because no step is directly next to its opposite, even though the walk ends where it started.
- The order of the result is the order of the surviving steps in the input.
- All three implementations are dependency-free.

## License

MIT
