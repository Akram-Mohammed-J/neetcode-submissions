class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
       
        let l = 0 
        let r =  nums.length
        let last = r -1

        while( l < r) {
            let mid  = Math.floor((l+r)/2)
            if(nums[mid] > nums[last]) {
                l = mid +1
            } else {
                r = mid
            }
        }
        return nums[l]
    }
}
