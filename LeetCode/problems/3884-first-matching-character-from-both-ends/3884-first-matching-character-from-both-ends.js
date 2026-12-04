/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    for(let L = 0; L<s.length; L++){
        if(s[L] == s[s.length-L-1]){return L;}
    }
    return -1;
};