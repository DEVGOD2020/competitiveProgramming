function ringTravelCost(targets, leaveCost) {
    let pSum = [0];
    for(let C of leaveCost) pSum.push(C + pSum.at(-1))
    
    const TOTAL = pSum.at(-1);
    let ans = 0;
    let curr = 1;
    for(let T of targets){
        if(T>curr){
            ans += Math.min(
                pSum[T-1]-pSum[curr-1], 
                TOTAL-(pSum[T]-pSum[curr]) 
            );
        }
        if(T<curr){
            ans += Math.min(
                pSum[curr]-pSum[T], 
                TOTAL-(pSum[curr-1]-pSum[T-1]) 
            );
        }
        curr = T;
    }
    return ans;
}