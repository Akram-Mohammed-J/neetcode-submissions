class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let dp = new Map();
        function f(i) {
            if (i == n) return 1;
            if (i > n) return 0;
            if (dp.has(i)) return dp.get(i);

            dp.set(i, f(i + 1) + f(i + 2));
            return dp.get(i);
        }
        return f(0);
    }
}
