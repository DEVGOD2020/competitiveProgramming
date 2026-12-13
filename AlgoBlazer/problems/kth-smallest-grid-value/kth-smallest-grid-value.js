function kthSmallestGridValue(grid, k) {
    let MINPQ = new MinPriorityQueue((el)=>grid[el[0]][el[1]]);
    for(let A = 0; A<grid.length; A++) MINPQ.push([A,0]);
    for(;k>0;k--){
        let [A,B] = MINPQ.pop();
        if(k==1){return grid[A][B];}
        if(B+1<grid[0].length) MINPQ.push([A,B+1]);
    }
}