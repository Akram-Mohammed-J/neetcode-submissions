class Solution {
    /**
     * @param {number[]} arr
     * @param {number} k
     * @param {number} x
     * @return {number[]}
     */
    findClosestElements(arr, k, x) {
        let left = 0;
        let right = arr.length - k;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            // Compare distances between x and the edges of the candidate window
            if (x - arr[mid] > arr[mid + k] - x) {
                // arr[mid + k] is closer to x than arr[mid], so shift the window right
                left = mid + 1;
            } else {
                // arr[mid] is closer or equally close (tie-breaker prefers smaller element)
                right = mid;
            }
        }

        return arr.slice(left, left + k);
    }
}
