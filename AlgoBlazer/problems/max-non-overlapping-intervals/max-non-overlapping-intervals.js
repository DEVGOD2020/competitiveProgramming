function maxNonOverlapping(intervals) {
    intervals.sort( (a,b)=> { return a[1]-b[1]; });
    let ans = 1;
    let prev = intervals[0];
    for(let [A,B] of intervals){
        if(A >= prev[1]){ans++;prev = [A,B];}
    }
    return ans;
}