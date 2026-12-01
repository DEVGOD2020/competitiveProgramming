const DATA = require('fs').readFileSync(0,'utf8').split(",").map((el)=>Number(el));

function run(data){
    for(let PC = 0; PC<data.length; PC++){
        if(data[PC] == 1){
            data[data[PC+3]] = data[data[PC+1]]+data[data[PC+2]];
            PC += 3;
            continue;
        }
        else if(data[PC] == 2){
            data[data[PC+3]] = data[data[PC+1]]*data[data[PC+2]];
            PC += 3;
            continue;
        }else if(data[PC] == 99){break;}
    }
}
function day1(){
    let data = [...DATA];
    data[1] = 12;
    data[2] = 2;
    run(data);
    console.log(data[0]);
};

function day2(){
    let data = [...DATA];
    for(let A = 0; A<99; A++){
        for(let B = 0; B<99; B++){
            data = [...DATA];
            data[1] = A;
            data[2] = B;
            run(data);
            if(data[0] == 19690720){
                console.log(100*A+B);
                return;
            }
        }
    }
}

day1();
day2();
