/**
 * @param {number[]} nums
 * @return {boolean}
 */
var increasingTriplet = function(nums) {
    let a=Infinity;
    let b=Infinity;
    for(let i of nums){
        if(i<=a){
            a=i;
        }else if(i<=b){
            b=i;
        }else{
            return true;
        }
    }
    return false;
};