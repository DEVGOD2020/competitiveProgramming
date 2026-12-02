const _ = require("lodash");

let lines = require('fs').readFileSync(0,'utf8').split("\n").map((el)=>Number(el));

console.log("Part 1: ",
    _.toPairs(
        _.countBy(lines)
    ).sort(
        (a,b)=>b[1]-a[1]
    ).slice(0,3)
    .map( (el)=>Number(el[0]))
    .reduce((sum,el)=>sum*el,1) 
);

console.log("Part 2: ",
    _.toPairs(
        _.countBy(lines)
    ).sort(
        (a,b)=>a[1]-b[1]
    ).slice(0,3)
    .map( (el)=>Number(el[0]))
    .reduce((sum,el)=>sum*el,1) 
);
