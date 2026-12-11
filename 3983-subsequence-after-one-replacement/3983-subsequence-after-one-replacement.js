/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    let n = s.length;
    let m = t.length;

    if (n > m) {
        return false;
    }

    let prefix = new Array(n).fill(-1);
    let suffix = new Array(n).fill(-1);

    
    let j = 0;

    for (let i = 0; i < n; i++) {
        while (j < m && s[i] !== t[j]) {
            j++;
        }

        if (j === m) {
            break;
        }

        prefix[i] = j;
        j++;
    }

    
    if (prefix[n - 1] !== -1) {
        return true;
    }

   
    j = m - 1;

    for (let i = n - 1; i >= 0; i--) {
        while (j >= 0 && s[i] !== t[j]) {
            j--;
        }

        if (j < 0) {
            break;
        }

        suffix[i] = j;
        j--;
    }

  
    for (let i = 0; i < n; i++) {
        let left = i === 0 ? -1 : prefix[i - 1];
        let right = i === n - 1 ? m : suffix[i + 1];

        if (left !== -1 || i === 0) {
            if (right !== -1 && right - left > 1) {
                return true;
            }
        }
    }

    return false;
};