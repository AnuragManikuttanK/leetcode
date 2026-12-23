/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function(chars) {
    let i=0;
    let re=0;
    while(i<chars.length){
        let ar=chars[i];
        let count=0;

        while(i<chars.length && chars[i]===ar){
            count++;
            i++;
        }
        chars[re]=ar;
        re++;
        if(count>1){
            let countstr=String(count);
            for(let j of countstr){
                chars[re]=j;
                re++;
            }
        }
    }
    return re;

};