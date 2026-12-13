/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function(nums) {
    let TARGET_XOR = 0;
    let ACTUAL_XOR = 0;

    for(let I = 1; I<nums.length+1; I++) TARGET_XOR ^= I;
    for(let I of nums) ACTUAL_XOR ^= I;

    let TARGET_BIT = (TARGET_XOR^ACTUAL_XOR) & -(TARGET_XOR^ACTUAL_XOR);

    let A = 0;
    let B = 0;
    for(let I = 1; I<nums.length+1; I++) if(I&TARGET_BIT){A^=I;}else{B^=I}
    for(let I of nums) if(I&TARGET_BIT){A^=I;}else{B^=I}
    
    if( nums.includes(A) ) return [A,B];
    return [B,A];
};