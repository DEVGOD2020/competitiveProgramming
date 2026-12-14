const MOD = 1e9+7;
const D = 256;
function minConversionCost(source, target, original, changed, cost) {
    const getHash = function(str){
        let hash = 0;
        for(chr of str) hash = (D*hash + chr.charCodeAt(0))%MOD;
        return hash;
    }

    let MASTER_MAP = new Map();
    let MAX_LEN = 0;
    for(let I = 0; I<original.length; I++){
        if( !MASTER_MAP.has(getHash(original[I])) ) MASTER_MAP.set( getHash(original[I]), MASTER_MAP.size);
        if( !MASTER_MAP.has(getHash(changed[I])) ) MASTER_MAP.set( getHash(changed[I]), MASTER_MAP.size);
        if(original[I].length > MAX_LEN) MAX_LEN = original[I].length;
    }

    const M = MASTER_MAP.size;

    let MIN_COST = Array.from(
        {length:M},()=>new Array(M).fill(Infinity)
    );

    for(let I = 0; I<M; I++) MIN_COST[I][I] = 0;

    for(let I = 0; I<original.length; I++){
        let A = MASTER_MAP.get( getHash(original[I]) );
        let B = MASTER_MAP.get( getHash(changed[I]) );
        MIN_COST[A][B] = Math.min(MIN_COST[A][B],cost[I])
    }

    for(let C = 0; C<M; C++){
        for(let A = 0; A<M; A++){
            if (MIN_COST[A][C] === Infinity) continue;
            for(let B = 0; B<M; B++){
                if(MIN_COST[A][C]+MIN_COST[C][B] < MIN_COST[A][B]){
                    MIN_COST[A][B] = MIN_COST[A][C]+MIN_COST[C][B];
                }
            }
        }
    }

    let DP = new Array(source.length+1).fill(Infinity);
    DP[0] = 0;

    for(let I = 0; I<source.length; I++){
        if(DP[I] == Infinity) continue;
        if(source[I] == target[I]){
            DP[I+1] = Math.min(DP[I+1],DP[I]);
        }
        let OG_HASH = 0;
        let CHANGE_HASH = 0;
        const Z_LIMIT = Math.min(source.length,I+MAX_LEN)
        for(let Z = I; Z<Z_LIMIT; Z++){
            OG_HASH = (D*OG_HASH + source.charCodeAt(Z))%MOD;
            CHANGE_HASH = (D*CHANGE_HASH + target.charCodeAt(Z))%MOD;
            if( MASTER_MAP.has(OG_HASH) && MASTER_MAP.has(CHANGE_HASH) ){
                let A = MASTER_MAP.get(OG_HASH);
                let B = MASTER_MAP.get(CHANGE_HASH);
                if( MIN_COST[A][B] != Infinity ){
                    DP[Z+1] = Math.min(DP[Z+1], DP[I]+MIN_COST[A][B]);
                }
            }
        }
    }

    return DP[source.length]==Infinity?-1:DP[source.length];
}