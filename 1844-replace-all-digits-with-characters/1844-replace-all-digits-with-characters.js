/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let re="";
    for(let i=0;i<s.length;i++){
        if(i%2===0){
            re+=s[i];
        }else{
            let a=s[i-1];
            let b=Number(s[i]);
            let c=String.fromCharCode(a.charCodeAt(0)+b);
            re+=c;
        }
    }
    return re;
};