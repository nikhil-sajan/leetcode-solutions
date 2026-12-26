/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const on = new Set();

    for (const bulb of bulbs) {
        if (on.has(bulb)) {
            on.delete(bulb);
        } else {
            on.add(bulb);
        }
    }

    return [...on].sort((a, b) => a - b);
};