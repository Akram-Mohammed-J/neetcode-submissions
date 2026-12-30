/**
 * class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
// canPartition(nums) {
//     const total = nums.reduce((previousValue, currentValue) => previousValue + currentValue);
//     if (total % 2 !== 0) {
//         return false;
//     }

//     const dpState = new Map();

//     function dfs(i, sum1, sum2) {
//         const key = `${i},${sum1},${sum2}`;
//         if (i == nums.length) {
//             return sum1 === sum2;
//         }
//         if (dpState.has(key)) {
//             return dpState.get(key);
//         }
//         if (dfs(i + 1, sum1 + nums[i], sum2)) {
//             dpState.set(key, true);
//             return true;
//         }
//         if (dfs(i + 1, sum1, sum2 + nums[i])) {
//             dpState.set(key, true);
//             return true;
//         }
//         dpState.set(key, false);
//         return false;
//     }
//     return dfs(0, 0, 0);
// }
// }

class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const total = nums.reduce((previousValue, currentValue) => previousValue + currentValue);
        let n = nums.length;
        if (total % 2 !== 0) {
            return false;
        }
        let target = total / 2;
        let dp = Array.from({ length: n + 1 }, () => Array(target + 1).fill(false));
        for (let i = 0; i <= n; i++) {
            dp[i][0] = true;
        }
        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= target; j++) {
                if (nums[i - 1] <= j) {
                    dp[i][j] = dp[i - 1][j] || dp[i - 1][j - nums[i - 1]];
                } else {
                    dp[i][j] = dp[i - 1][j];
                }
            }
        }
        return dp[n][target];
    }
}

//
