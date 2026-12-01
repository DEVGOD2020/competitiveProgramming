let num = Number(require('fs').readFileSync(0,'utf8'));

function day1(){
    let I = 0;
    let X = 0;
    let Y = 0;
    let TX = 1;
    let TY = 0;
    let DIR = 0;
    let A = 1;
    while(I<num){
        I++;
        if(DIR==0){X+=A;}
        if(DIR==1){Y+=-A;}
        if(DIR==2){X+=-A;}
        if(DIR==3){Y+=A;}

        if(X == TX && Y == TY){
            if(DIR==0){TY=-TX; DIR=1;}
            else if(DIR==1){TX=TY; DIR=2;}
            else if(DIR==2){TY=Math.abs(TX); DIR=3;}
            else if(DIR==3){TX=TY+1; DIR=0;}
        }
    }
    console.log(X+Y-1)
}

function day2(){
    let mat = Array.from({length:20},()=> new Array(20).fill(0));;
    let I = 0;
    let X = 0;
    let Y = 0;
    let TX = 1;
    let TY = 0;
    let DIR = 0;
    let A = 1;
    const OFFSET = 10;
    mat[OFFSET][OFFSET] = 1;
    while(I<num){
        I++;
        if(DIR==0){X+=A;}
        if(DIR==1){Y+=-A;}
        if(DIR==2){X+=-A;}
        if(DIR==3){Y+=A;}
        try{
            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET-1][X+OFFSET-1];
            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET][X+OFFSET-1];
            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET+1][X+OFFSET-1];

            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET-1][X+OFFSET];
            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET+1][X+OFFSET];

            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET-1][X+OFFSET+1];
            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET][X+OFFSET+1];
            mat[Y+OFFSET][X+OFFSET] += mat[Y+OFFSET+1][X+OFFSET+1];
        }catch{
            
        }
        if(mat[Y+OFFSET][X+OFFSET] > num){
            console.log(mat[Y+OFFSET][X+OFFSET]);
            break;
        }
        if(X == TX && Y == TY){
            if(DIR==0){TY=-TX; DIR=1;}
            else if(DIR==1){TX=TY; DIR=2;}
            else if(DIR==2){TY=Math.abs(TX); DIR=3;}
            else if(DIR==3){TX=TY+1; DIR=0;}
        }
    }
}

day1();
day2();
