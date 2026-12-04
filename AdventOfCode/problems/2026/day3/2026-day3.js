let lines = require('fs').readFileSync(0,'utf8').split("\n").map((el)=>el.split(""));
function solve(day){
    let ans = 0;
    let arr = [];
    for(let R = 0; R<lines.length; R++){
        for(let C = 0; C<lines[0].length; C++){
            if(lines[R][C] == "#"){arr.push([R,C]);}
        }
    }
    for(let A = 0; A<arr.length; A++){
        let [X,Y] = arr[A];
        for(let B = A+1; B<arr.length; B++){
            let [W,Z] = arr[B];
            const DIS = Math.hypot(X - W, Y - Z);
            if(day == 1 && Z-Y !== 0 && W-X !==0){continue;}
            let ANG = Math.atan( (Z-Y)/(W-X) );
            const XOFFSET = Math.round(DIS*Math.cos(ANG-(Math.PI/2)));
            const YOFFSET = Math.round(DIS*Math.sin(ANG-(Math.PI/2)));
           
            if( lines[ X+XOFFSET ]?.[ Y+YOFFSET ] === "#" &&
                lines[ W+XOFFSET ]?.[ Z+YOFFSET ] === "#"
            ){ ans++; }

            if( lines[ X-XOFFSET ]?.[ Y-YOFFSET ] === "#" &&
                lines[ W-XOFFSET ]?.[ Z-YOFFSET ] === "#"
            ){ ans++; }
        }
    }
    return ans/4;
}

console.log( solve(1) );
console.log( solve(2) );
