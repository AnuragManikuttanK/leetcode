/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function(str1, str2) {
    let a=str1.length;
    let b=str2.length;
    if(str1+str2!==str2+str1){
        return "";
    }else{
        while(b!==0){
            let c=b;
            b=a%b;
            a=c;
        }
        return str1.slice(0,a);
    }
};