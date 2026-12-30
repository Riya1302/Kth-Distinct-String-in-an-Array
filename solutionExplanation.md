# Solution

Count every string with a `Map`, then walk through the strings in first-seen order and stop at the `k`-th one that appears once.

## Step 1: Count each string

```js
const count = new Map();
for (const s of arr) {
    count.set(s, (count.get(s) || 0) + 1);
}
```

`count.get(s) || 0` gives `0` the first time a string is seen.

## Step 2: Find the k-th distinct string

```js
for (const [s, c] of count) {
    if (c === 1 && --k === 0) return s;
}
return "";
```

- A JavaScript `Map` keeps insertion order, so the strings come out in the order they first appeared in `arr`.
- `--k` only runs when `c === 1`, so `k` goes down once per distinct string.
- When `k` reaches `0`, the current string is the answer.
- If the loop ends first, there are fewer than `k` distinct strings, so the answer is `""`.

## Example Walkthrough

`arr = ["d","b","c","b","c","a"]`, `k = 2`

| String | Count | Distinct? | k after |
|---|---|---|---|
| d | 1 | yes | 1 |
| b | 2 | no | 1 |
| c | 2 | no | 1 |
| a | 1 | yes | 0, return `"a"` |

## Complexity

`n` is the length of `arr`. The strings are very short, so hashing one counts as constant time.

- **Time:** `O(n)`, one pass to count and one pass to search.
- **Space:** `O(n)` for the `Map`.
