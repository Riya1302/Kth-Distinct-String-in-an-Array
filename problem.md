# 2053. Kth Distinct String in an Array

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/kth-distinct-string-in-an-array/

## Problem (summary)

A string is "distinct" if it appears exactly once in the array `arr`. Going from left to right, return the `k`-th distinct string. If there are fewer than `k` of them, return an empty string.

## Examples

| arr | k | Distinct strings in order | Answer |
|---|---|---|---|
| `["d","b","c","b","c","a"]` | 2 | d, a | `"a"` |
| `["aaa","aa","a"]` | 1 | aaa, aa, a | `"aaa"` |
| `["a","b","a"]` | 3 | b | `""` |
