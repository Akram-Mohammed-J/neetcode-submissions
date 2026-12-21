class Solution {
    maxProfit(prices) {
        // two rows: memo[0][index] for isBuy=false, memo[1][index] for isBuy=true
        let memo = Array.from({ length: 2 }, () => new Array(prices.length).fill(null));

        function f(index, isBuy) {
            if (index >= prices.length) return 0;

            const row = isBuy ? 1 : 0;
            if (memo[row][index] !== null) {
                return memo[row][index];
            }

            let result;
            if (isBuy) {
                result = Math.max(f(index + 1, true), -prices[index] + f(index + 1, false));
            } else {
                result = Math.max(f(index + 1, false), prices[index] + f(index + 2, true));
            }

            memo[row][index] = result;
            return result;
        }

        return f(0, true);
    }
}
