class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    minPathSum(grid) {
        const m = grid.length;
        const n = grid[0].length;
        const dp = Array.from({ length: m }, () => Array(n).fill(-1));
        function dfs(r, c) {
            if (r >= m || c >= n || r < 0) {
                return Infinity;
            }
            if (r == m - 1 && c == n - 1) {
                return grid[r][c];
            }
            if (dp[r][c] !== -1) {
                return dp[r][c];
            }
            dp[r][c] = grid[r][c] + Math.min(dfs(r + 1, c) ,  dfs(r, c + 1));
            return dp[r][c]
        }
        return dfs(0, 0);
    }
}
