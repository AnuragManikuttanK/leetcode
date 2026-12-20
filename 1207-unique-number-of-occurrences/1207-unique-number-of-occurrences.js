/**
 * @param {number[]} arr
 * @return {boolean}
 */
var uniqueOccurrences = function(arr) {
    let a={};
    for(let i of arr){
        a[i]=(a[i] || 0) +1;
    }
        let b= Object.values(a);
        let re= new Set(b);
        return b.length===re.size;
    
};