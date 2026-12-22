class Solution {
    stoneGame(piles) {
        let dp = Array.from(
            { length: piles.length },
            () => Array(piles.length).fill(null)
        );

        function dfs(start, end) {
            if (start > end) {
                return 0;
            }

            // Already calculated
            if (dp[start][end] !== null) {
                return dp[start][end];
            }

            // Pick left
            let left = piles[start] - dfs(start + 1, end);

            // Pick right
            let right = piles[end] - dfs(start, end - 1);

            dp[start][end] = Math.max(left, right);

            return dp[start][end];
        }

        return dfs(0, piles.length - 1) > 0;
    }
}