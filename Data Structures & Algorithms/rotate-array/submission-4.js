class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums, k) {
        const n = nums.length
        k = k%n
        reverse(0 , nums.length -1)
        reverse(0, k-1)
        reverse(k, nums.length -1)


        function reverse(start, end) {
            let l = start
            let r = end;

            while(l < r) {
                let temp = nums[l]
                nums[l] = nums[r]
                nums[r] = temp
                l++
                r--
            }
        }
    }
}
