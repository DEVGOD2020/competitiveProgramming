function lastStepWithPath(rows, cols, blocked) {
    class UnionFind{
        constructor(){
            this.parent = new Array(rows*cols+2).fill(0);
            this.size = new Array(rows*cols+2).fill(1);
            for(let I = 0; I<rows*cols+2; I++){
                this.parent[I] = I;
            }
        }
        find(A){
            if(this.parent[A] != A){
                this.parent[A] = this.find(this.parent[A]);
            }
            return this.parent[A];
        }
        union(A,B){
            let rootA = this.find(A); let rootB = this.find(B);
            if(rootA != rootB){
                if(this.size[rootA] < this.size[rootB]){
                    this.parent[rootA] = rootB;
                    this.size[rootB] += this.size[rootA];
                }else{
                    this.parent[rootB] = rootA;
                    this.size[rootA] += this.size[rootB];
                }
            }
        }
    }
    
    let visited = new Array(rows*cols).fill(true);
    let ID = (ROW,COL)=>(ROW-1)*cols + (COL-1);
    const TOP = rows*cols;
    const BOTTOM = rows*cols+1;
    let myUF = new UnionFind();

    for(let I = blocked.length-1; I>=0; I--){
        let [R,C] = blocked[I];
        visited[ ID(R,C) ] = false;
        if(R == 1){myUF.union(TOP, ID(R,C) );}
        if(R == rows){myUF.union(BOTTOM, ID(R,C) );}
        if(!visited[ID(R-1,C)] ){
            if( R-1 >= 1 && R-1 <= rows && C >= 1 && C <= cols ){
                myUF.union(ID(R,C),ID(R-1,C));
            }
        }
        if(!visited[ID(R+1,C)] ){
            if( R+1 >= 1 && R+1 <= rows && C >= 1 && C <= cols ){
                myUF.union(ID(R,C),ID(R+1,C));
            }
        }
        if(!visited[ID(R,C-1)] ){
            if( R >= 1 && R <= rows && C-1 >= 1 && C-1 <= cols ){
                myUF.union(ID(R,C),ID(R,C-1));
            }
        }
        if(!visited[ID(R,C+1)] ){
            if( R >= 1 && R <= rows && C+1 >= 1 && C+1 <= cols ){
                myUF.union(ID(R,C),ID(R,C+1));
            }
        }
        if(myUF.find(TOP) === myUF.find(BOTTOM)){
            return I;
        }
    }
}