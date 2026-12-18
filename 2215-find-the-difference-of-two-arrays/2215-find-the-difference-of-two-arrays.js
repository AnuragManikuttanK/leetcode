/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[][]}
 */
var findDifference = function(nums1, nums2) {
    let a=[...new Set(nums1)];
    let b=[...new Set(nums2)];
    let re1=a.filter((num)=>!b.includes(num));
    let re2=b.filter((num)=>!a.includes(num));
    return [re1,re2];
};