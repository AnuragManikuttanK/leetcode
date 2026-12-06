/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function(s) {
    let a=s.split("");
    let left=0;
    let right=a.length-1;
    let vo="aeiouAEIOU";

    while(left<right){

    if(!vo.includes(a[left])){
        left++;
    }else if(!vo.includes(a[right])){
        right--;
    }else{
        let c=a[left];
        a[left]=a[right];
        a[right]=c;

        left++;
        right--;
    }
    }
    return a.join("");
};