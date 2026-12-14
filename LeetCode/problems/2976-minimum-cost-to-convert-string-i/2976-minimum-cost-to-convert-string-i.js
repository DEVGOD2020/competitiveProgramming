/**
 * @param {string} source
 * @param {string} target
 * @param {character[]} original
 * @param {character[]} changed
 * @param {number[]} cost
 * @return {number}
 */
var minimumCost = function(source, target, original, changed, cost) {
    let DP = Array.from({length:26},()=>new Array(26).fill(Infinity));
    for(let I = 0; I<26; I++){
        DP[I][I] = 0;
    }

    for(let I = 0; I<original.length; I++){
        let A = original[I].charCodeAt(0) - 97;
        let B = changed[I].charCodeAt(0) - 97;
        DP[A][B] = Math.min(DP[A][B],cost[I])
    }

    for(let C = 0; C<26; C++){
        for(let A = 0; A<26; A++){
            for(let B = 0; B<26; B++){
                if(DP[A][C]+DP[C][B] < DP[A][B]){
                    DP[A][B] = DP[A][C]+DP[C][B];
                }
            }
        }
    }

    let ans = 0;
    for(let I = 0; I<source.length; I++){
        ans += DP[source[I].charCodeAt(0) - 97][target[I].charCodeAt(0) - 97];
    }
    return ans==Infinity?-1:ans;
};