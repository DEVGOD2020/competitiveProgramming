function maximumSubarrayProduct(nums) {
    let ans = -Infinity;
    let max = 1;
    let min = 1;
    for(let num of nums){
        let tempMax = max;
        max = Math.max(num,min*num,max*num);
        min = Math.min(num,min*num,tempMax*num);
        ans = Math.max(ans,max);
    }
    return ans;
}