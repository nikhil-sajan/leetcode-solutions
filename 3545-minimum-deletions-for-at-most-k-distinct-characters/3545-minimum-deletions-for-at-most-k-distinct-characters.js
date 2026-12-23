/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Map();

    for (const char of s) {
        freq.set(char, (freq.get(char) || 0) + 1);
    }

    const frequencies = [...freq.values()].sort((a, b) => a - b);

    let deletions = 0;

    for (let i = 0; i < frequencies.length - k; i++) {
        deletions += frequencies[i];
    }

    return deletions;
};