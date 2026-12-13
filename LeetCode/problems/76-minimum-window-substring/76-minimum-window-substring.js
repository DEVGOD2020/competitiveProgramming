/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function(s, t) {
    let myMap = new Map();
    for(let chr of t){
        myMap.set(chr, (myMap.get(chr)??0)+1);
    }
    let L = 0;
    let R = 0;
    let A = 0;
    let B = Infinity;
    let COUNT = t.length;
    while(R<s.length){
        if(myMap.has(s[R])){
            if( myMap.get(s[R]) > 0){ COUNT--; }
            myMap.set(s[R], myMap.get(s[R])-1);
        }
        R++;
        while(COUNT == 0){
            if(R-L < B-A) [A,B] = [L,R];
            if(myMap.has(s[L])){
                if( myMap.get(s[L]) == 0) COUNT++;
                myMap.set( s[L], myMap.get(s[L])+1);
            }
            L++;
        }
    }
    
    return B == Infinity ? "" : s.slice(A,B);
};