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
