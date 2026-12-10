/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    let map=new Map();
    for(let i=0;i<nums.length;i++){
        map.set(nums[i],i);
    }
    for(let i=0;i<operations.length;i++){
    let ov=operations[i][0];
    let nv=operations[i][1];
    let re=map.get(ov);
    nums[re]=nv;
    map.delete(ov);
    map.set(nv,re);
    }
    return nums;
};