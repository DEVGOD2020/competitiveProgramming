/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function(items, budget) {
    let MEMO = Array.from({length:items.length+1},()=>new Array(1500).fill(-1));
    let minPrice = Infinity;
    let F = new Array(items.length).fill(0);
    for(let A = 0; A<items.length; A++){
        if(items[A][1] < minPrice){minPrice = items[A][1];}
        for(let B = 0; B<items.length; B++){
            if(items[A][0]%items[B][0] == 0 && A!=B){
                F[B]++;
            }
        }
    }

    let dp = function(I,cost){
        if(cost>budget){return -Infinity;}
        if(I==items.length){return Math.floor((budget-cost)/minPrice);}
        if(MEMO[I][cost] >= 0){return MEMO[I][cost];}
        let skip = dp(I+1,cost);
        let buy = 0;
        if(cost+items[I][1] <= budget){
            buy = dp(I+1,cost+items[I][1])+1+F[I];
        }
        MEMO[I][cost] = Math.max(buy,skip);
        return MEMO[I][cost];
    }

    return dp(0,0);
};