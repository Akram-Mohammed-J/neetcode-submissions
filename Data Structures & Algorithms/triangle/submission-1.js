class Solution {
    /**
     * @param {number[][]} triangle
     * @return {number}
     */
    minimumTotal(triangle) {
        let memo =  Array.from({length:triangle.length}, (_,r)=> new Array(triangle[r].length).fill(Infinity))
       function dfs(r,c) {
            if(r >= triangle.length) {
                return 0
            }
            if(memo[r][c] !== Infinity) {
                return memo[r][c]
            }
            memo[r][c] = triangle[r][c] + Math.min(dfs(r+1, c), dfs(r+1, c+1))
            return memo[r][c]
       }
       return dfs(0, 0)
    }
}
