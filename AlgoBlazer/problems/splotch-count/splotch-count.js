function countPaintSpots(canvas) {
    let parent = _.range(0,canvas.length*canvas[0].length);
    const ROWSIZE = canvas.length;
    const COLSIZE = canvas[0].length;

    function find(A) {
        if (parent[A] !== A) {parent[A] = find(parent[A]);}
        return parent[A];
    }

    function union(A,B){
        let ROOTA = find(A);
        let ROOTB = find(B);
        if(ROOTA != ROOTB){
            parent[ROOTA] = ROOTB;
        }
    }

    let ans = new Set();
    for(let row = 0; row<ROWSIZE; row++){
        for(let col = 0; col<COLSIZE; col++){
            if(canvas[row][col] == 1){
                if(row-1 >= 0 && canvas[row-1][col] == 1){
                    union( row*COLSIZE + col, (row-1)*COLSIZE + col);
                }
                if(col-1 >= 0 && canvas[row][col-1] == 1){
                    union( row*COLSIZE + col, row*COLSIZE + col-1);
                }
                if(row+1 < ROWSIZE && canvas[row+1][col] == 1){
                    union( row*COLSIZE + col, (row+1)*COLSIZE + col);
                }
                if(col+1 < COLSIZE && canvas[row][col+1] == 1){
                    union( row*COLSIZE + col, (row)*COLSIZE + col + 1);
                }
            }
        }
    }
    
    for(let row = 0; row<ROWSIZE; row++){
        for(let col = 0; col<COLSIZE; col++){
            if(canvas[row][col] == 1){
                ans.add( find(row*COLSIZE + col) );
            }
        }
    }

    return ans.size;
}