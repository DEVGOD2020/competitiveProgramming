function maxStudioSessions(sessionRequests) {
    sessionRequests.sort( (a,b)=> { return a[1]-b[1]; });
    let ans = 1;
    let prev = sessionRequests[0];
    for(let [A,B] of sessionRequests){
        if(A >= prev[1]){ans++;prev = [A,B];}
    }
    return ans;
}