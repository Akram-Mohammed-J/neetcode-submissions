class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeightII(stones) {
        let sum = stones.reduce((prev, curr) => {
            return prev + curr;
        }, 0);
        let target = Math.floor(sum / 2);
        let dp = new Map();
        function dfs(i, curTotal) {
           let key = `${i}-${curTotal}`;
            if (curTotal >= target || i == stones.length) {
                return Math.abs(sum - 2 * curTotal);
            }

            if (dp.has(key)) {
                return dp.get(key);
            }
            //choose not  to add choose to add
            dp.set(
                key,
                Math.min(
                    dfs(i + 1, curTotal),

                    dfs(i + 1, curTotal + stones[i]),
                ),
            );
            return dp.get(key);
        }
        return dfs(0, 0);
    }
}
