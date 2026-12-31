/**
 * @param {string} expression
 * @return {string}
 */
var fractionAddition = function(expression) {
    const gcd = (a, b) => {
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    };

    let numerator = 0;
    let denominator = 1;

    const fractions = expression.match(/[+-]?\d+\/\d+/g);

    for (const fraction of fractions) {
        const [num, den] = fraction.split("/").map(Number);

        numerator = numerator * den + num * denominator;
        denominator *= den;

        const divisor = gcd(Math.abs(numerator), denominator);

        numerator /= divisor;
        denominator /= divisor;
    }

    return `${numerator}/${denominator}`;
};