class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    uniquePathsWithObstacles(grid) {
        const m = grid.length;
        const n = grid[0].length;
        const dp = Array.from({ length: m }, () => Array(n).fill(-1));
        function dfs(i, j) {
            if (i < 0 || j >= n || i >= m || j >= n || grid[i][j] === 1 ) {
                return 0;
            }
            if (i === m - 1 && j === n - 1) {
                return 1;
            }
              if (dp[i][j] !== -1) {
                return dp[i][j];
            }
            dp[i][j] = dfs(i + 1, j) + dfs(i, j + 1);
            return dp[i][j];
        }
        return dfs(0, 0);
    }
}
