function largestConcatenation(nums) {
    const compare = (a,b)=>(b + a).localeCompare(a + b);
    let ans = nums.map((el)=>""+el).sort(compare).join("");
    return ans[0]=="0"?"0":ans;
}