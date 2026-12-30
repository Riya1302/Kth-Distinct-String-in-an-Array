/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const count = new Map();
    for (const s of arr) {
        count.set(s, (count.get(s) || 0) + 1);
    }

    // A Map keeps insertion order, so keys come out in first-seen order.
    for (const [s, c] of count) {
        if (c === 1 && --k === 0) return s;
    }
    return "";
};
