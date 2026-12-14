/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    let preSum = 0, count = 0, obj = {'0' : 1};
    for(let i = 0; i < nums.length; i++) {
        preSum += nums[i];
        if (obj[preSum - k] > 0) {
            count += obj[preSum - k];
        }
        obj[preSum] = obj[preSum] ? obj[preSum] + 1 : 1;
    }
    return count; 
};