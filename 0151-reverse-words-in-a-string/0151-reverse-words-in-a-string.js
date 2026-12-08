/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function(s) {
    let a=s.trim().replace(/\s+/g," ");
    let re=a.split(" ");
    re.reverse();
    let ar=re.join(" ");
    return ar;
};