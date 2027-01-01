class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    numSquares(n) {
        const memo = new Map();

        function dfs(i, n) {
            if (n == 0) {
                return 0;
            }
            if (i * i > n) {
                return Infinity;
            }

            const key = i + "," + n;
            if (memo.has(key)) {
                return memo.get(key);
            }

            const use = 1 + dfs(i, n - i * i); // take i*i, can reuse it
            const skip = dfs(i + 1, n);        // move on to the next square

            const count = Math.min(use, skip);
            memo.set(key, count);
            return count;
        }

        return dfs(1, n);
    }
}