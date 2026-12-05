class Solution {
    /**
     * @param {number[][]} triangle
     * @return {number}
     */
    minimumTotal(triangle) {
        let dpState = Array.from({length: triangle.length}, (_, r )=> Array(triangle[r].length).fill(Infinity) )
        console.log(dpState)
        function dfs(r, c) {
            if(r >= triangle.length) {
                return 0
            }
            if(dpState[r][c] !== Infinity) {
                return dpState[r][c]
            }
            dpState[r][c] = triangle[r][c] + Math.min(dfs(r+1, c), dfs(r+1, c+1))
            return dpState[r][c]
        }
        return dfs(0,0)
        
    }
}
