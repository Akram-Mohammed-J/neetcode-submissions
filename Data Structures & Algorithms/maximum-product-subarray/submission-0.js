class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
       let n = nums.length;
    let maxProd = Number.MIN_SAFE_INTEGER;

    // leftToRight to store product from left to Right
    let leftToRight = 1;

    // rightToLeft to store product from right to left
    let rightToLeft = 1;

    for (let i = 0; i < n; i++) {
        if (leftToRight === 0)
            leftToRight = 1;
        if (rightToLeft === 0)
            rightToLeft = 1;

        // calculate product from index left to right
        leftToRight *= nums[i];

        // calculate product from index right to left
        let j = n - i - 1;
        rightToLeft *= nums[j];
        maxProd = Math.max(leftToRight, rightToLeft, maxProd);
    }
    return maxProd;
        
    }
}
