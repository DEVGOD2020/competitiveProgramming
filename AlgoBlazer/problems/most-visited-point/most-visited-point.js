function mostVisitedPoint(n, stops) {
    let sweep = [];
    for(let I = 1; I<stops.length; I++){
        let MIN = stops[I-1]<stops[I]?stops[I-1]:stops[I];
        let MAX = stops[I-1]>stops[I]?stops[I-1]:stops[I];
        sweep.push([MIN,1]);
        sweep.push([MAX+1,-1]);
    }
    sweep.sort( (a,b)=>a[0]-b[0]);
    
    let ans = -1;
    let best = 0;
    let curr = 0;

    let I = 0;
    while(I<sweep.length){
        let prev = sweep[I][0];
        while(I<sweep.length && sweep[I][0] == prev) curr += sweep[I++][1];
        if(curr > best) ans = prev; best = curr;
    }
    return ans;
}