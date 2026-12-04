let DATA = require('fs').readFileSync(0,'utf8').split("");
DATA.unshift("r");

function day1(){
    let map = Object.fromEntries("roygbv".split("").map((el,I)=>[el,I]));

    let ans = 0;
    for(let I = 1; I<DATA.length; I++){
        if( DATA[I] == DATA[I-1] ){ans+=6; continue;}
        ans += ((map[DATA[I]]-map[DATA[I-1]]+6)%6);
    }
    console.log(ans);
}

function day2(){
    let map = Object.fromEntries("roygbv".split("").map((el,I)=>[el,I]));
    DATA.sort((a,b)=>map[a]-map[b]);
    let ans = 0;
    for(let I = 1; I<DATA.length; I++){
        if( DATA[I] == DATA[I-1] ){ans+=6; continue;}
        ans += ((map[DATA[I]]-map[DATA[I-1]]+6)%6);
    }
    console.log(ans);
}

day1();
day2();
