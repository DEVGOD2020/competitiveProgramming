function maxRodValue(prices, n) {
    let DP = new Array(n).fill(0);
    DP[0] = prices[0];
    for(let I = 1; I<n; I++){
        let MAX = prices[I];
        for(let Z = 0; Z<I; Z++){
            MAX = Math.max( DP[Z]+DP[I-Z-1], MAX);
        }
        DP[I] = MAX;
    }
    return DP[n-1];
}