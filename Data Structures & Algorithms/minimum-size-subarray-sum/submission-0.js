class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target, nums) {
        let l = 0;
        let r = 0;
        let minLength = Infinity;
        let runningSum = 0;
        while (r < nums.length) {
            runningSum += nums[r];
            r++;
            while (runningSum >= target) {
                minLength = Math.min(minLength, r-l);
                runningSum -= nums[l];
                l++;
            }
        }

        

        return minLength === Infinity ? 0 : minLength;
    }
}
