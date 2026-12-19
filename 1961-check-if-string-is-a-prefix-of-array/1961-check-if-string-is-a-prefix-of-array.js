/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    for(let i=0;i<words.length;i++){
    let a=words.slice(0,i+1).join("");
    if(a===s){
        return true;
    }
    }
    return false;
};