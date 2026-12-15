/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let a=0;
    for(let i=0;i<k;i++){
        a+=nums[i];
    }
    let maxa=a;
    for(let i=k;i<nums.length;i++){
        a=a-nums[i-k]+nums[i];
        maxa=Math.max(maxa,a);
    }
    return maxa/k;
};