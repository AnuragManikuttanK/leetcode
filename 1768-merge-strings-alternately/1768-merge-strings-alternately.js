/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
var mergeAlternately = function(word1, word2) {
    let re=word1.split("");
    let ar=word2.split("");
    let a=[];
    for(let i=0;i<Math.max(re.length,ar.length);i++){
        if(re[i]!==undefined){
            a.push(re[i]);
        }

        if(ar[i]!==undefined){
            a.push(ar[i]);
        }
    }
    return a.join("");
};